using Microsoft.AspNetCore.Mvc;
using Registration.Models;
using Registration.Service;
// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Registration.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class RegistrationController : ControllerBase
    {
        // POST api/<RegistrationController>
        [HttpPost]
        public IActionResult Post([FromBody] User user)
        {
            if (!RegistrationService.PushUser(user))
            {
                return BadRequest();
            }
            Console.WriteLine($"Name: {user.Name}");
            Console.WriteLine($"Email: {user.Email}");
            Console.WriteLine($"Password: {user.Password}");
            return Ok();
        }
    }
}
