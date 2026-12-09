output "parameter_arns" {
  description = "ARNs of the Parameter Store parameters that the terraform plan role reads"
  value = [
    aws_ssm_parameter.cloudflare_api_token.arn,
    aws_ssm_parameter.karibari_auth_better_auth_secret.arn,
    aws_ssm_parameter.karibari_auth_github_client_id.arn,
    aws_ssm_parameter.karibari_auth_github_client_secret.arn,
    aws_ssm_parameter.karibari_remote_mcp_client_secret.arn,
  ]
}
