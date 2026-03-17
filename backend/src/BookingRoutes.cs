using System.Text.Json;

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

      SQLQuery(
        "INSERT INTO bookings (userId, screeningId, bookingNumber, totalPrice, email) VALUES (@userId, @screeningId, @bookingNumber, @totalPrice, @email)",
        body
      );

      // Hämta id på bokningen vi nyss skapade
      var result = SQLQueryOne(
        "SELECT id FROM bookings WHERE bookingNumber = @bookingNumber",
        body,
        context
      );

      return RestResult.Parse(context, result);
    });

    App.MapPost("/api/bookings/{id}/send-confirmation", (HttpContext context, string id) =>
    {

      var info = SQLQueryOne(
        "SELECT * FROM booking_details_email WHERE bookingId = @bookingId",
        new { bookingId = id },
        context
      );

      var htmlBody = $@"
        <h2>Bokningsbekräftelse</h2>
        <p>Stort tack för din bokning! Här nedan kommer relevant information:<p>
        <p><b>Film:</b> {info.movieTitle}</p>
        <p><b>Tid:</b> {info.startTime}</p>
        <p><b>Salong:</b> {info.theaterName}</p>
        <p><b>Platser:</b> {info.seats}</p>
        <p><b>Bokningsnummer:</b> {info.bookingNumber}</p>
        <p><b>Totalpris:</b> {info.totalPrice} kr (betalning görs på plats)</p>
      ";

        EmailService.SendEmail((string)info.email, "Bokningsbekräftelse", htmlBody);


      return RestResult.Parse(context, new { success = true });
    });
  }
}