// ====> count like
let totalLike = 0;

function incrementLikes() {
  const like = document.getElementById("like-count-value");
  if (like) {
    totalLike++;
    like.innerText = totalLike;
  }
}

// ====> clock
function executeClockCycle() {
  const clockLive = document.getElementById("live-clock");
  
  if (!clockLive) return; 

  const dateTime = new Date();
  let hours = dateTime.getHours();
  let mins = dateTime.getMinutes();
  let seconds = dateTime.getSeconds();

  // ===> format date picker
  hours = hours < 10 ? "0" + hours : hours;
  mins = mins < 10 ? "0" + mins : mins;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  
  clockLive.innerText = `${hours}:${mins}:${seconds}`;
}
setInterval(executeClockCycle, 1000);
executeClockCycle();

// ===> filter box
function switchTabs(id) {
  const btnTab = document.querySelectorAll(".tab-btn");
  const tabContain = document.querySelectorAll(".tab-content");
  const panel = document.getElementById(`panel-${id}`);

  btnTab.forEach((i) => i.classList.remove("active"));
  tabContain.forEach((p) => p.classList.remove("active"));

  const activeBtn = Array.from(btnTab).find((i) =>
    i.getAttribute("onclick") && i.getAttribute("onclick").includes(id)
  );
  if (activeBtn) activeBtn.classList.add("active");

  if (panel) {
    panel.classList.add("active");
    if (id === "skills") {
      animateProgressBars();
    } else {
      resetProgressBars();
    }
  }
}

/// ====> skill layout
function animateProgressBars() {
  const skills = document.querySelectorAll(".progress-bar-fill");
  skills.forEach((b) => {
    const targets = b.getAttribute("data-target");
    if (targets) b.style.width = targets;
  });
}
function resetProgressBars() {
  const skills = document.querySelectorAll(".progress-bar-fill");
  skills.forEach((b) => {
    b.style.width = "0%";
  });
}

// =====> Form Transaction Logic
let entries = 0;

function handleFormSubmission(e) {
  e.preventDefault();

  const username = document.getElementById("input-username");
  const msg = document.getElementById("input-message");
  const contain = document.getElementById("entries-wrapper");
  const fb = document.getElementById("fallback-message");
  const totalCmd = document.getElementById("total-comments");

  // secure app
  if (!username || !msg || !contain) return;

  if (username.value.trim() === "" || msg.value.trim() === "") {
    alert("សូមបំពេញព័ត៌មានអោយបានគ្រប់គ្រាន់។");
    return;
  }

  if (fb) {
    fb.remove();
  }

  const cmdNote = document.createElement("div");
  cmdNote.className = "guestbook-entry";

  const authNote = document.createElement("div");
  authNote.className = "entry-author";
  authNote.innerText = username.value.trim() + " : ";

  const bodyNote = document.createElement("div");
  bodyNote.className = "entry-body";
  bodyNote.innerText = msg.value.trim();

  cmdNote.appendChild(authNote);
  cmdNote.appendChild(bodyNote);

  contain.insertBefore(cmdNote, contain.firstChild);
  entries++;
  
  if (totalCmd) {
    totalCmd.innerText = entries;
  }

  username.value = "";
  msg.value = "";
}