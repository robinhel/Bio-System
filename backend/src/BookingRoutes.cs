namespace WebApp;

public static class BookingRoutes
{

    public static void Start()
    {
        App.MapPost("/api/bookings", (HttpContext context, JsonElement bodyJson) =>
{
    var body = JSON.Parse(bodyJson.ToString());
    var user = Session.Get(context, "user");

    // Bestäm vilken e-post som ska användas
    // Om inloggad: använd sessionens mail. Annars: använd mailen från formuläret.
    string customerEmail = user != null ? (string)user.email : (string)body.email;
    
    // Vi vill nog ändå ha ett userId i databasen om man är inloggad, 
    // men tillåta null om man är gäst.
    var userId = user != null ? user.id : null;

    if (string.IsNullOrEmpty(customerEmail)) {
        return RestResult.Parse(context, new { error = "E-postadress saknas." });
    }

    // Här kör ni er SQL Query. 
    // Obs: Se till att din databas-tabell tillåter att userId är NULL
    var result = SQLQueryOne(@"
        INSERT INTO bookings (userId, screeningId, totalTickets, guestEmail) 
        VALUES (@userId, @screeningId, @totalTickets, @guestEmail) 
        RETURNING id", 
        new { 
            userId, 
            body.screeningId, 
            body.totalTickets,
            guestEmail = customerEmail // Spara mailen så ni vet vem som bokat
        }
    );

    if (result != null) {
        try {
            EmailService.SendEmail(customerEmail, "Bokningsbekräftelse", 
                $"<h1>Tack för din bokning!</h1><p>Ditt bokningsnummer är <b>{result.id}</b>.</p>");
        } catch (Exception ex) {
            Console.WriteLine("Mailfel: " + ex.Message);
        }
    }

    return RestResult.Parse(context, result);
});
}
}