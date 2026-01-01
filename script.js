const projectInfo = document.getElementById("projectInfo");
const assetsGrid = document.getElementById("assetsGrid");
const taskList = document.getElementById("taskList");
const journeyBoard = document.getElementById("journeyBoard");
const journeyArrow = document.getElementById("journeyArrow");

/* Task-2: one page = one task */
const selectedTask = projectData.tasks[0];

/* PROJECT INFO */
function renderProjectInfo(project) {
  projectInfo.innerHTML = `
    <h2>${project.title}</h2>
    <p>${project.short_description}</p>
  `;
}

/* JOURNEY BOARD */
function renderJourneyBoard(task) {
  taskList.innerHTML = "";

  const taskItem = document.createElement("li");
  taskItem.textContent = task.task_title;
  taskList.appendChild(taskItem);

  const assetList = document.createElement("ul");

  task.assets.forEach(asset => {
    const li = document.createElement("li");
    li.textContent = asset.asset_title;
    assetList.appendChild(li);
  });

  taskList.appendChild(assetList);
}

/* REUSABLE ASSET CONTAINER */
function AssetContainer(asset) {
  const card = document.createElement("div");
  card.className = "asset";

  card.innerHTML = `
    <div class="asset-header">
      <span>${asset.asset_title}</span>
      <span class="arrow">▼</span>
    </div>
    <div class="asset-body">
      <div class="asset-desc">${asset.asset_description}</div>
      <div class="asset-content">${renderAssetContent(asset)}</div>
    </div>
  `;

  const arrow = card.querySelector(".arrow");
  const desc = card.querySelector(".asset-desc");

  arrow.onclick = () => {
    const open = desc.style.display === "block";
    desc.style.display = open ? "none" : "block";
    arrow.textContent = open ? "▼" : "▲";
  };

  return card;
}

/* ASSET TYPE HANDLER */
function renderAssetContent(asset) {
  switch (asset.asset_content_type) {
    case "video":
      return `<iframe src="${asset.asset_content.trim()}" allowfullscreen></iframe>`;

    case "threadbuilder":
      return `
        <input placeholder="Sub Thread 1" />
        <input placeholder="Sub Thread 2" />
        <textarea placeholder="Summary for Thread A"></textarea>
      `;

    case "article":
      if (asset.asset_content.trim()) {
        return `<a href="${asset.asset_content.trim()}" target="_blank">Read more</a>`;
      }
      return `
        <input placeholder="Title" />
        <textarea rows="6" placeholder="Write your article..."></textarea>
      `;

    default:
      return "";
  }
}

/* RENDER ALL ASSETS */
function renderAssets(task) {
  assetsGrid.innerHTML = "";
  task.assets.forEach(asset => {
    assetsGrid.appendChild(AssetContainer(asset));
  });
}

/* JOURNEY TOGGLE */
journeyArrow.onclick = () => {
  const open = journeyBoard.classList.toggle("open");
  journeyArrow.textContent = open ? "❮" : "❯";
};

/* INIT */
renderProjectInfo(projectData);
renderJourneyBoard(selectedTask);
renderAssets(selectedTask);
