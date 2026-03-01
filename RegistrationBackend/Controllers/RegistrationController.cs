using Microsoft.AspNetCore.Mvc;
using Registration.Models;
using Registration.Service;
// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Registration.Controllers // это старый тип задания неймспейсов, когда через скобки делается, лучше современный подход все же. применимо ко всем файлам)
{
    [Route("[controller]")] //для апи запросов лучше было бы префикс api/ добавить, так можно сказать всегда делают, это отделит апи от статических файлов)
    [ApiController]
    public class RegistrationController : ControllerBase
    {
        // POST api/<RegistrationController>
        [HttpPost]
        public IActionResult Post([FromBody] User user) //по моделям и сущностям отдельно поговорим)
        {
            if (!RegistrationService.PushUser(user))
            {
                return BadRequest(); // смотри, 400 респонс это значит что что-то не то с данными, в плане не бизнес логика должна это проверять, а скажем пароль пустой, или емейл без @ символа
                //а у тебя по сути тут правильнее было 409 респонс использовать, это как раз конфликт
            }
            Console.WriteLine($"Name: {user.Name}");
            Console.WriteLine($"Email: {user.Email}");
            Console.WriteLine($"Password: {user.Password}");
            //понятно что это для тестирования, но в  реальном проекте никогда не стоит логировать персональные данные, пароль вообще логировать нельзя никогда)) 
            return Ok();
        }
    }
}
