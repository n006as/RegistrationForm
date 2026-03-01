using Registration.Models;
using Registration.Memory;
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
            Database.Users.Add(newUser);
            return true;
        }
    }
}
