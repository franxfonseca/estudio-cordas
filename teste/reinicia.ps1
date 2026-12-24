# Reinicia so o servidor do jogo
Get-CimInstance Win32_Process -Filter "Name='pythonw.exe'" | ? { $_.CommandLine -like '*servidor.py*--sem-abrir*' } | % { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Process -FilePath "$PSScriptRoot\..\.venv\Scripts\pythonw.exe" -ArgumentList 'servidor.py','--sem-abrir' -WorkingDirectory "$PSScriptRoot\.." -WindowStyle Hidden
