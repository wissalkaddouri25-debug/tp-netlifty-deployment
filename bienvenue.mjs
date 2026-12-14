
export default async (request) => {

  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ message: "Méthode non autorisée" }),
      {
        status: 405,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  try {
    const donnees = await request.json();
    const nom = String(donnees.nom || "").trim();

    if (!nom || nom.length > 60) {
      return new Response(
        JSON.stringify({ message: "Nom invalide." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    return new Response(
      JSON.stringify({
        message: `Bonjour ${nom} ! Votre demande a été traitée par le serveur Cloud.`
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );

  } catch (erreur) {
    return new Response(
      JSON.stringify({ message: "Données invalides." }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};
