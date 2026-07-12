using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using System.IO.Enumeration;

namespace VideoDownloader.Controllers;

[ApiController]
[Route("downloads")]
public class DownloadController : ControllerBase
{
    [HttpPost]
    public IActionResult Download([FromBody] DownloadRequest request)
    {
        Console.WriteLine("--docker catch request--");
        Console.WriteLine(request.Url);
        Process.Start(new ProcessStartInfo
        {
            FileName = "python3",
            Arguments = $"-m yt_dlp -o /downloads/%(title)s.%(ext)s {request.Url}",
            UseShellExecute = false
        });

        return Ok(new { status="started" });
    }
} 
public class DownloadRequest
{
    public string Url {get; set;} = "";
}