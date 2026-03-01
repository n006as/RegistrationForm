using Registration.Models;
using Registration.Memory;
// так же перед неймспейсом принято пустую строку ставить)
namespace Registration.Service
{
    public static class RegistrationService
    {
        public static bool PushUser(User newUser)
        {
            if (Database.Users.Count != 0)
            {
                foreach (var user in Database.Users)
                {
                    if (user.Email == newUser.Email)
                    {
                        return false;
                    }
                }
            }
            //первый момент - для текущего ок, но у тебя сейчас по сути в базу сохраняется пароль как есть, что критично для безопасности) напомни, объясню как делают  обычно
            Database.Users.Add(newUser);
            //пока ок, как перейдешь на DI то надо использовать репозиторий, то есть промежуточный класс для доступа к БД)
            return true;
        }
    }
}
