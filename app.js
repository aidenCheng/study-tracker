const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function fmtMetric(m){
  const icon = {
    todayStudy:"⏱️", todaySport:"🏃", todayTasks:"✅", todayRate:"📈",
    stats:"📊", badges:"🏆", grades:"🎓", points:"🪙"
  }[m.key] || "•";
  return `
    <div class="metric">
      <div class="k">${m.name}<span class="icon">${icon}</span></div>
      <div class="v">${m.value || "&nbsp;"}</div>
    </div>`;
}

function renderMetrics(){
  $("#streakDays").textContent = DB.streakDays;
  $("#totalPlans").textContent = DB.totalPlans;
  $("#metrics").innerHTML = DB.metrics.map(fmtMetric).join("");
}

function tagClass(cat){
  return ({英语:"en", 运动:"sport", 语文:"cn", 数学:"math"}[cat] || "en");
}

function renderPlan(){
  const html = `
    <div class="card">
      <div class="toolbar">
        <div style="font-weight:900;font-size:18px">学习计划</div>
        <div style="display:flex;gap:10px;align-items:center">
          <button class="btn ghost" id="btnCardSettings">统计卡片设置</button>
          <button class="btn" id="btnAddPlan">+ 添加计划</button>
        </div>
      </div>

      <div class="plan-list">
        ${DB.plans.map(p=>`
          <div class="plan-item">
            <div class="tag ${tagClass(p.cat)}">${p.cat}</div>
            <div class="plan-mid">
              <div class="t">${p.title}</div>
              <div class="s">${p.sub}</div>
            </div>
            <div style="text-align:right">
              <div class="timer">${p.t}</div>
              <div class="status">✔ ${p.status}</div>
            </div>
          </div>
        `).join("")}
      </div>

      <div style="margin-top:12px;display:flex;gap:10px;justify-content:flex-end">
        <button class="btn green">备份数据</button>
        <button class="btn purple">导入数据</button>
        <button class="btn danger">清空学习计划</button>
      </div>

      <div style="margin-top:10px;color:var(--muted);font-size:12px;text-align:center">
        学习计划与打卡统计助手 | v0.1（界面复刻版）
      </div>
    </div>
  `;
  $("#page-plan").innerHTML = html;

  $("#btnAddPlan").onclick = () => openModal("#modalAddPlan");
  $("#btnCardSettings").onclick = () => openModal("#modalCardSettings");
}

let charts = [];

function destroyCharts(){
  charts.forEach(c => c?.destroy?.());
  charts = [];
}

function renderStats(){
  const html = `
    <div class="grid2">
      <div class="card">
        <div class="toolbar">
          <div style="font-weight:900">每日计划完成情况</div>
          <button class="btn ghost" id="btnCriteria">达成条件 ▾</button>
        </div>
        <canvas id="c1" height="120"></canvas>
      </div>

      <div class="card">
        <div style="font-weight:900">每日学习时间 VS 运动时间 VS 娱乐时间</div>
        <canvas id="c2" height="120"></canvas>
      </div>
    </div>

    <div class="grid2" style="margin-top:12px">
      <div class="card">
        <div style="font-weight:900">各分类总用时占比</div>
        <canvas id="c3" height="140"></canvas>
      </div>

      <div class="card">
        <div style="font-weight:900">计划用时 vs 实际用时（示例）</div>
        <canvas id="c4" height="140"></canvas>
      </div>
    </div>
  `;
  $("#page-stats").innerHTML = html;

  $("#btnCriteria").onclick = () => openModal("#modalCriteria");

  destroyCharts();

  // Chart 1: completion bars
  const days = ["11/2","11/3","11/4","11/5","11/6","11/7","11/8","11/9"];
  charts.push(new Chart($("#c1"),{
    type:"bar",
    data:{
      labels:days,
      datasets:[
        { label:"计划数量", data:[9,7,8,7,9,2,9,5] },
        { label:"完成数量", data:[9,7,8,7,9,2,9,5] }
      ]
    },
    options:{responsive:true, plugins:{legend:{position:"top"}}}
  }));

  // Chart 2: daily hours
  charts.push(new Chart($("#c2"),{
    type:"bar",
    data:{
      labels:days,
      datasets:[
        { label:"学习时间(小时)", data:[3.6,1.5,1.8,1.0,1.7,0.5,5.3,1.8] },
        { label:"运动时间(小时)", data:[0,0.2,0.2,0,0,0,0,0.2] },
        { label:"娱乐时间(小时)", data:[0,0,0,0,0,0,0,0] }
      ]
    },
    options:{responsive:true, plugins:{legend:{position:"top"}}}
  }));

  // Chart 3: pie
  charts.push(new Chart($("#c3"),{
    type:"pie",
    data:{
      labels:["英语","运动","数学","语文"],
      datasets:[{ data:[4.6,0.6,4.8,7.7] }]
    },
    options:{responsive:true}
  }));

  // Chart 4: horizontal bar
  charts.push(new Chart($("#c4"),{
    type:"bar",
    data:{
      labels:["语文","数学","英语","运动"],
      datasets:[
        { label:"计划用时(分钟)", data:[50,160,160,70] },
        { label:"实际用时(分钟)", data:[462,289,277,37] }
      ]
    },
    options:{indexAxis:"y", responsive:true, plugins:{legend:{position:"top"}}}
  }));
}

function renderBadges(){
  const html = `
    <div class="card">
      <div class="toolbar">
        <div style="font-weight:900;font-size:18px">勋章墙 <span style="color:var(--muted);font-size:12px">解锁 24/总数 40</span></div>
        <div style="display:flex;gap:10px">
          <button class="btn ghost">+ 添加勋章</button>
          <button class="btn ghost">批量添加勋章</button>
          <button class="btn danger">清空勋章</button>
        </div>
      </div>

      <div class="badge-wall">
        ${DB.badges.map(b=>`
          <div class="badge ${b.locked ? "locked":""}">
            <div class="icon">${b.icon}</div>
            <div class="name">${b.name}</div>
            <div class="desc">${b.desc}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  $("#page-badges").innerHTML = html;
}

function renderGrades(){
  const html = `
    <div class="card">
      <div class="toolbar">
        <div style="font-weight:900;font-size:18px">成绩统计追踪</div>
        <div style="display:flex;gap:10px">
          <button class="btn ghost">+ 添加成绩</button>
          <button class="btn ghost">成绩分析</button>
        </div>
      </div>

      <div class="list">
        ${DB.grades.map(g=>`
          <div class="grade-item">
            <div class="tag ${tagClass(g.subject)}">${g.subject}</div>
            <div>
              <div style="font-weight:900">${g.title}</div>
              <div style="color:var(--muted);font-size:12px;margin-top:4px">
                📅 ${g.date} · 目标分：${g.target} · 平均分：${g.avg} · 最高分：${g.top}
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end">
              <div class="badgeScore ${g.warn ? "warn":""}">
                ${g.score.split("/")[0]}
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="grid2" style="margin-top:12px">
      <div class="card">
        <div style="font-weight:900">排名变化趋势（示例）</div>
        <canvas id="cRank" height="120"></canvas>
      </div>
      <div class="card">
        <div style="font-weight:900">薄弱环节分析（示例）</div>
        <canvas id="cWeak" height="120"></canvas>
      </div>
    </div>
  `;
  $("#page-grades").innerHTML = html;

  destroyCharts();
  charts.push(new Chart($("#cRank"),{
    type:"line",
    data:{
      labels:["语文","数学","英语一","英语二","物理","化学","语文二","英语三"],
      datasets:[
        { label:"班级排名", data:[6,4,3,3,5,4,3,3] },
        { label:"年级排名", data:[18,9,4,6,12,7,12,23] }
      ]
    },
    options:{responsive:true}
  }));

  charts.push(new Chart($("#cWeak"),{
    type:"radar",
    data:{
      labels:["完形填空","语法","计算","几何","阅读理解","识字"],
      datasets:[
        { label:"数学", data:[10,20,80,20,10,0] },
        { label:"语文", data:[0,0,0,30,40,80] }
      ]
    },
    options:{responsive:true}
  }));
}

function renderRewards(){
  const html = `
    <div class="card">
      <div class="toolbar">
        <div style="font-weight:900;font-size:18px">积分奖励兑换</div>
        <button class="btn ghost">+ 添加奖励</button>
      </div>

      <div class="grid3">
        ${DB.rewards.map(r=>`
          <div class="card" style="border-radius:18px">
            <div style="font-size:34px">${r.icon}</div>
            <div style="font-weight:900;margin-top:6px">${r.name}</div>
            <div style="color:var(--muted);margin-top:6px">${r.cost} 积分</div>
            <button class="btn" style="margin-top:10px;width:100%">兑换</button>
          </div>
        `).join("")}
      </div>

      <div style="margin-top:10px;color:var(--muted);font-size:12px;text-align:center">
        当前积分：<b>${DB.metrics.find(m=>m.key==="points").value}</b>
      </div>
    </div>
  `;
  $("#page-rewards").innerHTML = html;
}

function renderSettings(){
  const html = `
    <div class="card small">
      <div style="font-weight:900;font-size:18px">设置</div>
      <div style="color:var(--muted);margin-top:6px">这里先放“卡片显示/隐藏”等配置。下一版我会把所有页面配置项补齐。</div>
      <div style="margin-top:12px;display:flex;gap:10px">
        <button class="btn ghost" onclick="openModal('#modalCardSettings')">统计卡片显示设置</button>
        <button class="btn ghost" onclick="openModal('#modalCriteria')">达成条件列表</button>
      </div>
    </div>
  `;
  $("#page-settings").innerHTML = html;
}

function openModal(sel){ $(sel).classList.remove("hidden"); }
function closeModal(sel){ $(sel).classList.add("hidden"); }

function wireModals(){
  $$("[data-close]").forEach(btn=>{
    btn.onclick = () => closeModal(btn.getAttribute("data-close"));
  });

  // card settings list
  const list = $("#cardSettingsList");
  list.innerHTML = DB.metrics.map(m=>`
    <label class="chk">
      <input type="checkbox" checked data-metric="${m.key}">
      <div>${m.name}</div>
    </label>
  `).join("");

  $("#btnSaveCardSettings").onclick = () => closeModal("#modalCardSettings");

  // criteria radios
  $("#criteriaList").innerHTML = DB.criteria.map((c,i)=>`
    <label class="rad">
      <input type="radio" name="criteria" ${i===0?"checked":""}>
      <div>${c}</div>
    </label>
  `).join("");

  // save plan (demo only)
  $("#btnSavePlan").onclick = () => {
    // 这里只做演示：把输入拼到 plans 里
    const cat = $("#planCategory").value;
    const title = $("#planName").value || "新计划";
    const desc = $("#planDesc").value || "内容：—";
    DB.plans.unshift({
      cat,
      tag: tagClass(cat),
      title,
      sub: `${desc} · 实际时间：—`,
      t: "00:00:00",
      status: "未开始"
    });
    closeModal("#modalAddPlan");
    renderPlan();
  };

  // week pick
  $$("#weekPick .wk").forEach(b=> b.onclick = ()=> b.classList.toggle("on"));

  // default date
  const today = new Date();
  const iso = today.toISOString().slice(0,10);
  $("#planStart").value = iso;
  $("#planEnd").value = iso;
}

function setRoute(route){
  // rail/tab active
  $$(".rail-item").forEach(b=> b.classList.toggle("active", b.dataset.route===route));
  $$(".tab").forEach(b=> b.classList.toggle("active", b.dataset.route===route));

  // pages
  const pages = ["plan","stats","badges","grades","rewards","settings"];
  pages.forEach(p => $(`#page-${p}`)?.classList.toggle("hidden", p!==route));

  // render
  if(route==="plan") renderPlan();
  if(route==="stats") renderStats();
  if(route==="badges") renderBadges();
  if(route==="grades") renderGrades();
  if(route==="rewards") renderRewards();
  if(route==="settings") renderSettings();
}

function wireNav(){
  $$(".rail-item, .tab").forEach(b=>{
    b.onclick = () => setRoute(b.dataset.route);
  });
  $("#railToggle").onclick = () => $("#rail").classList.toggle("collapsed");
}

function registerSW(){
  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("./sw.js");
  }
}

renderMetrics();
wireNav();
wireModals();
registerSW();
setRoute("plan");
