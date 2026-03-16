namespace WebApp;

public static class BookingRoutes
{

  public static void Start()
  {
    App.MapPost("/api/bookings", (HttpContext context, JsonElement bodyJson) =>
    {
      var body = JSON.Parse(bodyJson.ToString());
      string bkg = "BKG-" + Guid.NewGuid().ToString().Substring(0, 6).ToUpper();
      body.bookingNumber = bkg;

      SQLQuery("INSERT INTO bookings (userId, screeningId, bookingNumber, totalPrice, email) VALUES (@userId, @screeningId, @bookingNumber, @totalPrice, @email)", body);

      var result = SQLQueryOne("SELECT id FROM bookings WHERE bookingNumber = @bookingNumber", body);

      if (result != null)
      {
        result.bookingNumber = bkg;
        EmailService.SendEmail((string)body.email, "Bokningsbekräftelse", $"Ditt nummer är: {bkg}");
      }

      return RestResult.Parse(context, result);
    });
  }
}






