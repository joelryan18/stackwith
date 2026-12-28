// One distance along the page, measured from actual destinations. A long
// project title or the gallery/index switch can move any of these stops.
const limit = n => Math.min(1, Math.max(0, n));
const ease = n => n * n * (3 - 2 * n);

export function createVoyage(body, intro, catalog) {
  const about = document.querySelector("#practice");
  const notes = document.querySelector("#notes");
  const finish = document.querySelector(".atlas-closing");
  const print = intro.querySelector(".atlas-relief__print");
  const controls = [...intro.querySelectorAll(".atlas-cover__spread, .atlas-relief__caption, .atlas-cover__index")];
  const marks = [0,0,0,0,0];
  const active = body.classList.contains("show-eclipse");
  const state = { active, phase:0, visible:false, horizon:false, reading:false };
  function measure() {
    if (!active) return;
    const top = el => el.getBoundingClientRect().top + scrollY;
    const h = innerHeight;
    marks[0] = top(catalog) - h*.65;
    marks[1] = top(catalog) - h*.05;
    marks[2] = top(about) + Math.min(about.offsetHeight,h)*.5 - h*.54;
    marks[3] = top(notes) - h*.15;
    marks[4] = Math.min(top(finish) - h*.05, document.documentElement.scrollHeight - h);
  }
  function update(enabled, inspecting, firstStop) {
    enabled = active && enabled;
    body.classList.toggle("voyage-live", enabled);
    if (!enabled) {
      state.visible = state.horizon = state.reading = false;
      body.classList.remove("voyage-away", "voyage-reading");
      print?.style.removeProperty("pointer-events");
      return;
    }
    const y = scrollY;
    const interval = (start,end) => limit((y-start)/Math.max(1,end-start));
    const departure = interval(0,firstStop * .8);
    const returnFlight = interval(marks[0],marks[1]);
    const profile = interval(marks[2] - Math.min(innerHeight, (marks[2]-marks[1])*.8),marks[2]);
    const journal = interval(marks[2],marks[3]);
    const contact = interval(marks[3],marks[4]);
    const gallery = interval(marks[1],marks[2]-innerHeight);
    state.phase = returnFlight > 0
      ? 4 + .44*returnFlight + .46*gallery + 1.10*profile + journal + contact
      : departure;
    const opacity = inspecting ? 0 : Math.max(1-ease(limit((departure-.54)/.46)),ease(returnFlight));
    state.horizon = opacity === 1 && returnFlight === 0;
    state.visible = opacity > 0;
    state.reading = !inspecting && returnFlight >= 1;
    print.style.setProperty("--pass-opacity", opacity.toFixed(4));
    print.style.setProperty("--pass-dark", (.59*returnFlight - .51*profile + .56*journal - .14*contact).toFixed(3));
    // Only the opening receives direct canvas gestures. The content above it
    // is ordinary HTML, including every keyboard and touch destination.
    print.style.pointerEvents = !inspecting && departure < .5 ? "auto" : "none";
    const show = 1-ease(limit((departure-.035)/.32));
    for(const control of controls) control.style.setProperty("--pass-copy",show.toFixed(3));
    body.classList.toggle("voyage-away", !inspecting && departure>.35);
    body.classList.toggle("voyage-reading", !inspecting && returnFlight>.02);
    body.style.setProperty("--pass-position", Math.round(10000 * interval(0, document.documentElement.scrollHeight-innerHeight))/100+"%");
  }
  return {state, measure, update};
}
