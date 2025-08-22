fetch("data.json")
  .then((response) => response.json())
  .then((data) => {

    let total = 100 * data.length;
    let totalMarks = 0;

    const summaryRows = document.querySelector("#summary-rows");

    data.forEach((obj) => {
      console.log(obj);

      totalMarks += obj.score;

      let rowHtml = `
      <div> 
      <img src="${obj.icon}"/>
      <span class="row-title">${obj.category}</span>
      </div>
      
      <div>
      <span class="row-score">${obj.score}</span><span class="total"> / 100</span>
      </div>`;

      const newCard = document.createElement("div");
      newCard.classList.add(`${obj.category.toLowerCase()}`, "row");

      newCard.innerHTML = rowHtml;

      summaryRows.append(newCard);
    });

    let percentage = (totalMarks / total) * 100;

    const totalScore = document.querySelector(".total-percentage");
    totalScore.textContent = Math.trunc(percentage);
  });
