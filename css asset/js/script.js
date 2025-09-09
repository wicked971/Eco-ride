<script>
  const roleSelect = document.getElementById("role"); // si tu utilises un <select>
  const ajoutTrajet = document.getElementById("ajout-trajet");

  roleSelect.addEventListener("change", function() {
    if (roleSelect.value === "chauffeur" || roleSelect.value === "les2") {
      ajoutTrajet.style.display = "block"; // afficher
    } else {
      ajoutTrajet.style.display = "none"; // cacher
    }
  });
</script>
