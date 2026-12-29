const steps = [
  {
    "id": 1,
    "text": "Сохраните исходный снимок, отделите наблюдение от предположения и соберите вопрос преподавателю.",
    "buttons": [
      {
        "text": "Подготовить разбор",
        "action": "funnel:goto:2"
      },
      {
        "text": "Скачать памятку",
        "url": "https://guide-generator.leestygpt.workers.dev/g/kovalev-dnevnik-praktiki.pdf"
      }
    ],
    "type": "welcome",
    "_position": {
      "x": 0,
      "y": 0
    }
  },
  {
    "id": 2,
    "text": "Что уже есть для разбора?",
    "buttons": [
      {
        "text": "Снимок до решения",
        "action": "funnel:goto:3"
      },
      {
        "text": "Только итоговый график",
        "action": "funnel:goto:4"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 390,
      "y": 270
    }
  },
  {
    "id": 3,
    "text": "Отметьте на копии момент, когда принималось решение. Сохраните исходный кадр отдельно.\n\nКакой вопрос вы хотите обсудить?",
    "buttons": [
      {
        "text": "Разметка",
        "action": "funnel:goto:5"
      },
      {
        "text": "Правило из урока",
        "action": "funnel:goto:6"
      },
      {
        "text": "Сравнение двух кадров",
        "action": "funnel:goto:7"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 780,
      "y": 540
    }
  },
  {
    "id": 4,
    "text": "Сделайте копию и закройте правую часть графика. Отметьте, что было известно к выбранному моменту.\n\nКакой вопрос вы хотите обсудить?",
    "buttons": [
      {
        "text": "Разметка",
        "action": "funnel:goto:5"
      },
      {
        "text": "Правило из урока",
        "action": "funnel:goto:6"
      },
      {
        "text": "Сравнение двух кадров",
        "action": "funnel:goto:7"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 780,
      "y": 810
    }
  },
  {
    "id": 5,
    "text": "На листе 5 восстановите последовательность действий и отметьте, почему передвинули каждую линию.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "https://guide-generator.leestygpt.workers.dev/g/kovalev-dnevnik-praktiki.pdf"
      },
      {
        "text": "Написать Дмитрию",
        "url": "https://vk.com/da_kovalev_ok"
      },
      {
        "text": "Форматы обучения",
        "url": "https://murzzsite.github.io/kovalev-treyding/#services"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 780,
      "y": 1080
    }
  },
  {
    "id": 6,
    "text": "На листе 4 выпишите формулировку и укажите конкретную деталь на первом кадре.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "https://guide-generator.leestygpt.workers.dev/g/kovalev-dnevnik-praktiki.pdf"
      },
      {
        "text": "Написать Дмитрию",
        "url": "https://vk.com/da_kovalev_ok"
      },
      {
        "text": "Форматы обучения",
        "url": "https://murzzsite.github.io/kovalev-treyding/#services"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 1170,
      "y": 1350
    }
  },
  {
    "id": 7,
    "text": "На листе 6 отделите события, которые произошли позже, от фактов, известных при разборе.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "https://guide-generator.leestygpt.workers.dev/g/kovalev-dnevnik-praktiki.pdf"
      },
      {
        "text": "Написать Дмитрию",
        "url": "https://vk.com/da_kovalev_ok"
      },
      {
        "text": "Форматы обучения",
        "url": "https://murzzsite.github.io/kovalev-treyding/#services"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 1170,
      "y": 1620
    }
  }
];
const dialog = document.querySelector('#dialog');
const heading = dialog.querySelector('h2');
const answers = dialog.querySelector('.answers');
const historyIds = [];

function showStep(id) {
  const block = steps.find(step => step.id === id);
  dialog.hidden = false;
  heading.textContent = block.text;
  dialog.querySelector('.progress').textContent = block.buttons.some(button => button.action)
    ? 'Ваш выбор' : 'Что можно сделать дальше';
  answers.replaceChildren();
  for (const choice of block.buttons) {
    const element = document.createElement(choice.url ? 'a' : 'button');
    element.textContent = choice.text;
    if (choice.url) {
      element.href = choice.url;
    } else {
      element.addEventListener('click', () => {
        historyIds.push(id);
        showStep(Number(choice.action.split(':').pop()));
      });
    }
    answers.append(element);
  }
  heading.focus({preventScroll:true});
  dialog.scrollIntoView({block:'start'});
}
function begin() {
  historyIds.length = 0;
  showStep(2);
}
document.querySelector('#begin').addEventListener('click', begin);
document.querySelector('#reset').addEventListener('click', begin);
document.querySelector('#back').addEventListener('click', () => {
  if (historyIds.length) {
    showStep(historyIds.pop());
  } else {
    dialog.hidden = true;
    document.querySelector('#begin').focus();
  }
});
