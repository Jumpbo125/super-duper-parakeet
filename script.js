async function loadImage() {
  const res = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
  );

  const data = await res.json();

  document.getElementById("spaceImg").src = data.url;
  document.getElementById("title").innerText = data.title;
}