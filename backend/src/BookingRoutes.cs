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

    App.MapGet("/api/bookings/upcoming/{userId:int}", (HttpContext context, int userId) =>
    {
      var result = SQLQuery(@"
        SELECT b.*, s.startTime
        FROM bookings b
        JOIN screenings s ON s.id = b.screeningId
        WHERE b.userId = @userId
          AND s.startTime >= NOW()
        ORDER BY s.startTime ASC
      ", new { userId }, context);

      return RestResult.Parse(context, result);
    });

    App.MapGet("/api/bookings/past/{userId:int}", (HttpContext context, int userId) =>
    {
      var result = SQLQuery(@"
        SELECT b.*, s.startTime
        FROM bookings b
        JOIN screenings s ON s.id = b.screeningId
        WHERE b.userId = @userId
          AND s.startTime < NOW()
        ORDER BY s.startTime DESC
      ", new { userId }, context);

      return RestResult.Parse(context, result);
    });

    App.MapDelete("/api/bookings/{id:int}/{userId:int}", (HttpContext context, int id, int userId) =>
    {
      SQLQuery("DELETE FROM bookings WHERE id = @id AND userId = @userId", new { id, userId });
      return RestResult.Parse(context, new { ok = true });
    });
  }
}






