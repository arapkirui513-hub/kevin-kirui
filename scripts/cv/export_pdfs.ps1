# Export every CV .docx in a folder to PDF with Microsoft Word.
# Run after build_cvs.py, from the repo root:
#   powershell -ExecutionPolicy Bypass -File scripts/cv/export_pdfs.ps1
# Optional: -Dir <folder> (defaults to public/cv).
param(
  [string]$Dir = (Join-Path $PSScriptRoot "..\..\public\cv")
)

$ErrorActionPreference = "Stop"
$Dir = (Resolve-Path $Dir).Path
$wdFormatPDF = 17

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
try {
  Get-ChildItem -Path $Dir -Filter "Kevin-Kirui-*-CV.docx" | ForEach-Object {
    $pdf = [System.IO.Path]::ChangeExtension($_.FullName, ".pdf")
    $doc = $word.Documents.Open($_.FullName, $false, $true)
    try {
      # Positional: path, format, open after, optimise for print, whole doc,
      # from, to, content only, IncludeDocProps (title/author), KeepIRM,
      # no bookmarks, DocStructureTags (tagged PDF), BitmapMissingFonts, not PDF/A.
      $doc.ExportAsFixedFormat($pdf, $wdFormatPDF, $false, 0, 0, 1, 1, 0, $true, $true, 0, $true, $true, $false)
      Write-Output "exported $([System.IO.Path]::GetFileName($pdf))"
    } finally {
      $doc.Close($false)
    }
  }
  $htPdf = Join-Path $Dir "Kevin-Kirui-HealthTech-CV.pdf"
  $aliasPdf = Join-Path $Dir "kevin-kirui-cv.pdf"
  if (Test-Path $htPdf) {
    Copy-Item -Path $htPdf -Destination $aliasPdf -Force
    Write-Output "synced kevin-kirui-cv.pdf"
  }
} finally {
  $word.Quit()
  [System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
}
