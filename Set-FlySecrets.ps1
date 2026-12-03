# MindBridgeAI - Fly.io Secrets Setup
# This script reads your .env file and sets secrets on Fly.io

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Set Fly.io Secrets from .env" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "ERROR: .env file not found!" -ForegroundColor Red
    Write-Host "Please create .env file first." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Read .env file
$envVars = @{}
Get-Content ".env" | ForEach-Object {
    $line = $_.Trim()
    
    # Skip empty lines and comments
    if ($line -and -not $line.StartsWith("#")) {
        $parts = $line -split "=", 2
        if ($parts.Count -eq 2) {
            $key = $parts[0].Trim()
            $value = $parts[1].Trim().Trim('"')
            
            # Only add if value is not empty and not a placeholder
            if ($value -and $value -notlike "*your_*" -and $value -ne "development" -and $value -ne "production") {
                $envVars[$key] = $value
            }
        }
    }
}

Write-Host "Found environment variables in .env:" -ForegroundColor Green
Write-Host "----------------------------------------"

# Display what we found (masked)
# Accept the old VITE_ names from .env, but store them on Fly WITHOUT the prefix.
# Keys are only read by the server at runtime; they must never reach the browser.
$rename = @{ "VITE_GROQ_API_KEY" = "GROQ_API_KEY"; "VITE_HUGGINGFACE_API_KEY" = "HUGGINGFACE_API_KEY"; "VITE_OPENAI_API_KEY" = "OPENAI_API_KEY" }
foreach ($old in @($rename.Keys)) {
    if ($envVars.ContainsKey($old) -and -not $envVars.ContainsKey($rename[$old])) { $envVars[$rename[$old]] = $envVars[$old] }
    $envVars.Remove($old)
}
$requiredVars = @("GROQ_API_KEY", "DATABASE_URL", "JWT_SECRET")
$optionalVars = @("HUGGINGFACE_API_KEY", "OPENAI_API_KEY")

foreach ($var in $requiredVars) {
    if ($envVars.ContainsKey($var)) {
        $maskedValue = "[set, " + $envVars[$var].Length + " chars]"
        Write-Host "✓ $var`: $maskedValue" -ForegroundColor Green
    } else {
        Write-Host "✗ $var`: NOT SET" -ForegroundColor Red
    }
}

foreach ($var in $optionalVars) {
    if ($envVars.ContainsKey($var)) {
        $maskedValue = "[set, " + $envVars[$var].Length + " chars]"
        Write-Host "○ $var`: $maskedValue (optional)" -ForegroundColor Yellow
    }
}

Write-Host "----------------------------------------"
Write-Host ""

# Check if any required variable is missing
$missingVars = $requiredVars | Where-Object { -not $envVars.ContainsKey($_) }
if ($missingVars.Count -gt 0) {
    Write-Host "ERROR: Missing required variables:" -ForegroundColor Red
    $missingVars | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
    Write-Host ""
    Write-Host "Please add these to your .env file." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Ready to Set Secrets" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$confirm = Read-Host "Do you want to set these secrets on Fly.io? (Y/N)"
if ($confirm -ne "Y" -and $confirm -ne "y") {
    Write-Host "Cancelled." -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "Setting secrets on Fly.io..." -ForegroundColor Cyan
Write-Host ""

# Set each secret
$successCount = 0
$failCount = 0

foreach ($key in $envVars.Keys) {
    # Only set relevant secrets
    if (($requiredVars + $optionalVars) -contains $key) {
        Write-Host "Setting $key..." -ForegroundColor Yellow
        
        $value = $envVars[$key]
        $escapedValue = $value -replace '"', '\"'
        
        # Execute fly secrets set
        $output = fly secrets set "$key=$escapedValue" 2>&1
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ $key set successfully" -ForegroundColor Green
            $successCount++
        } else {
            Write-Host "✗ Failed to set $key" -ForegroundColor Red
            Write-Host "  Error: $output" -ForegroundColor Red
            $failCount++
        }
        
        # Small delay to avoid rate limiting
        Start-Sleep -Milliseconds 500
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✓ Successful: $successCount" -ForegroundColor Green
if ($failCount -gt 0) {
    Write-Host "✗ Failed: $failCount" -ForegroundColor Red
}
Write-Host ""

Write-Host "Verifying secrets..." -ForegroundColor Cyan
fly secrets list

Write-Host ""
Write-Host "Done! You can now run: fly deploy" -ForegroundColor Green
Write-Host ""
Read-Host "Press Enter to exit"
