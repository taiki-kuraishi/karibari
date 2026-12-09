data "aws_iam_policy_document" "terraform_plan_assume_role" {
  statement {
    actions = ["sts:AssumeRole"]

    principals {
      type        = "AWS"
      identifiers = [var.management_terraform_plan_role_arn]
    }
  }
}

resource "aws_iam_role" "terraform_plan" {
  name               = var.terraform_plan_role_name
  assume_role_policy = data.aws_iam_policy_document.terraform_plan_assume_role.json
}

resource "aws_iam_role_policy_attachment" "terraform_plan_read_only" {
  role       = aws_iam_role.terraform_plan.name
  policy_arn = "arn:aws:iam::aws:policy/ReadOnlyAccess"
}

# fnox exec reads through GetParameters. Decrypting with the AWS managed key alias/aws/ssm
# needs no kms:Decrypt grant: its key policy already allows principals in the account calling
# through SSM.
data "aws_iam_policy_document" "terraform_plan_secrets_read" {
  statement {
    actions   = ["ssm:GetParameter", "ssm:GetParameters", "ssm:GetParametersByPath"]
    resources = var.parameter_arns
  }

  # ReadOnlyAccess allows reading every parameter value in this shared account, and this role is
  # reachable from pull_request CI, so it is limited to karibari's own parameters.
  statement {
    effect        = "Deny"
    actions       = ["ssm:GetParameter", "ssm:GetParameters", "ssm:GetParametersByPath"]
    not_resources = var.parameter_arns
  }
}

resource "aws_iam_role_policy" "terraform_plan_secrets_read" {
  name   = "ura-karibari-secrets-read"
  role   = aws_iam_role.terraform_plan.id
  policy = data.aws_iam_policy_document.terraform_plan_secrets_read.json
}
