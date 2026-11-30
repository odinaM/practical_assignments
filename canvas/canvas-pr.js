document.addEventListener("DOMContentLoaded", function () {
  const canvas = document.getElementById("canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const labels = ["Боевик", "Комедия", "Драма", "Фантастика", "Ужасы"];
  const colors = ["#4A90E2", "#F5A623", "#B8B8F3", "#F8E9A1", "#9AD0C2"];

  function getValues() {
    return [
      Number(document.getElementById("v1").value) || 0,
      Number(document.getElementById("v2").value) || 0,
      Number(document.getElementById("v3").value) || 0,
      Number(document.getElementById("v4").value) || 0,
      Number(document.getElementById("v5").value) || 0,
    ];
  }

  window.drawChart = function () {
    const values = getValues();
    const total = values.reduce((a, b) => a + b, 0);

    // Очищается весь холст
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Заголовок
    ctx.fillStyle = "#2c3e50";
    ctx.font = "bold 18px Nunito, Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Возраст подписчиков блога", canvas.width / 2, 30);
    ctx.fillText("«Математика с мистером Фоксом»", canvas.width / 2, 55);

    // Параметры круга
    // Смещается круг влево, чтобы справа влезла легенда
    const cx = 190;
    const cy = 260;
    const radius = 150;

    if (total === 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = "#eee";
      ctx.fill();
      return;
    }

    let startAngle = -Math.PI / 2;

    for (let i = 0; i < values.length; i++) {
      const sliceAngle = (values[i] / total) * Math.PI * 2;
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.closePath();

      ctx.fillStyle = colors[i];
      ctx.fill();

      // Обводка
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#ff8c42";
      ctx.stroke();

      // Проценты
      const percent = Math.round((values[i] / total) * 100);
      if (percent > 5) {
        const midAngle = startAngle + sliceAngle / 2;
        const tx = cx + Math.cos(midAngle) * radius * 0.6;
        const ty = cy + Math.sin(midAngle) * radius * 0.6;

        ctx.fillStyle = "#2c3e50";
        ctx.font = "bold 15px Nunito, Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(percent + "%", tx, ty);
      }
      startAngle = endAngle;
    }

    // Легенда справа
    drawLegend();
  };

  function drawLegend() {
    const startX = 370; // X начала легенды
    const startY = 180; // Y первой строки
    const lineHeight = 34;

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    for (let i = 0; i < labels.length; i++) {
      const y = startY + i * lineHeight;

      // Цветной квадратик
      ctx.fillStyle = colors[i];
      ctx.fillRect(startX, y, 18, 18);

      // Текст
      ctx.fillStyle = "#2c3e50";
      ctx.font = "15px Nunito, Arial";
      ctx.fillText(labels[i], startX + 28, y + 9);
    }
  }

  // Первый рендер
  drawChart();
});
