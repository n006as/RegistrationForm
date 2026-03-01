using Registration.Models; //юзинг не используется, не принципиально сейчас, но в реальных проектах лучше следить за таким, чтобы не замусоривать файлы)

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp",
        policy =>
        {
            policy.WithOrigins(
                    "http://localhost:4200",
                    "https://localhost:4200"
                  )
                  .AllowAnyMethod()
                  .AllowAnyHeader()
                  .AllowCredentials(); //сомневаюсь что сейчас это нужно и используется)
        });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}
else
{
    app.UseExceptionHandler("/error");
}
app.UseHttpsRedirection();

app.UseCors("AllowAngularApp");

app.UseAuthorization(); //сомневаюсь что сейчас это нужно и используется)

app.MapControllers();

app.Run();

//советую еще сваггер добавить, это прям маст хев практически всегда, и для разработчиков, и для тестировщиков, например у нас тестировщики точно сваггером пользуются когда автотесты пишут)