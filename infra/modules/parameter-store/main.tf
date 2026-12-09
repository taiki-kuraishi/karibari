# Values are written with `fnox set`, never passed to terraform, so they stay out of state:
# terraform creates each parameter with a placeholder and ignores the value from then on.
# Standard-tier SecureString parameters under the AWS managed key (alias/aws/ssm) cost nothing,
# unlike Secrets Manager's per-secret charge.
# The personal account is shared with other repos, hence the URA_KARIBARI_ prefix.
resource "aws_ssm_parameter" "cloudflare_api_token" {
  name  = "URA_KARIBARI_CLOUDFLARE_API_TOKEN"
  type  = "SecureString"
  value = "placeholder"

  lifecycle {
    ignore_changes = [value]
  }
}

resource "aws_ssm_parameter" "karibari_auth_better_auth_secret" {
  name  = "URA_KARIBARI_BETTER_AUTH_SECRET"
  type  = "SecureString"
  value = "placeholder"

  lifecycle {
    ignore_changes = [value]
  }
}

resource "aws_ssm_parameter" "karibari_auth_github_client_id" {
  name  = "URA_KARIBARI_GITHUB_CLIENT_ID"
  type  = "SecureString"
  value = "placeholder"

  lifecycle {
    ignore_changes = [value]
  }
}

resource "aws_ssm_parameter" "karibari_auth_github_client_secret" {
  name  = "URA_KARIBARI_GITHUB_CLIENT_SECRET"
  type  = "SecureString"
  value = "placeholder"

  lifecycle {
    ignore_changes = [value]
  }
}

resource "aws_ssm_parameter" "karibari_remote_mcp_client_secret" {
  name  = "URA_KARIBARI_REMOTE_MCP_CLIENT_SECRET"
  type  = "SecureString"
  value = "placeholder"

  lifecycle {
    ignore_changes = [value]
  }
}
