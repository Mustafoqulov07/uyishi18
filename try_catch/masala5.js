function yoshTekshir(yosh) {
  if (yosh < 18) throw new Error("Yosh 18 dan kichik");
  return "Kirish mumkin";
}

try {
    console.log(yoshTekshir(12))
} catch (err) {
    console.log(err.message);
}