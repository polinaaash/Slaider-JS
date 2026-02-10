const dataset = [
  {
    name: 'Rostov-on-Don, Admiral',
    img: './public/pics/rst_adm.png',
    mainText: 'Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families',
    city:'Rostov-on-Don LCD admiral',  
    apArea:'81 m2',
    repTime:'3.5 months',
    repCost:'Upon request'
  },
  {
    name: 'Sochi Thieve',
    img: './public/pics/sch_th.png',
    mainText: 'Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families',
    city:'Sochi Thieves',  
    apArea:'105 m2',
    repTime:'4 months',
    repCost:'Upon request'
  },
  {
    name: 'Rostov-on-Don Patriotic',
    img: './public/pics/rst_pat.png',
    mainText: 'Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families',
    city:'Rostov-on-Don Patriotic',  
    apArea:'93 m2',
    repTime:'3 months',
    repCost:'Upon request'
  }
];

const dots = {
  active: './public/svg/dot_act.svg',
  disabled: './public/svg/dot_inc.svg'
};

let currentIndex = 0; // глобальная переменная для отслеживания состояния слайдера

document.addEventListener('DOMContentLoaded', init);

function init() {
  renderTabs(); // рендер табов
  renderPics(); // рендер пикч
  renderDots(); // рендер кружочков от управления слайдером
  setupArrows(); // ивенты на клики стрелок
  renderProjectInfo(); // рендер текстушек
}

function renderTabs() {
  const container = document.getElementById('sld-name');
  if (!container) return;
  
  container.innerHTML = '';
  
  dataset.forEach((item, index) => {
    const tab = document.createElement('span');
    tab.textContent = item.name;
    tab.dataset.index = index;
    tab.className = 'tab-item';
    
    if (index === currentIndex) {
      tab.classList.add('active');
    }
    
    tab.addEventListener('click', () => updateSlider(index));
    container.appendChild(tab);
  });
}

function renderPics() {
  const container = document.getElementById('sld-pics');
  if (!container) return;
  
  container.innerHTML = `
    <div class="slide active">
      <img src="${dataset[currentIndex].img}" alt="Slider image">
    </div>
  `;
}

function renderDots() {
  const dotsContainer = document.querySelector('.arr-mid-cnt');
  if (!dotsContainer) return;
  
  dotsContainer.innerHTML = '';
  
  dataset.forEach((_, index) => {
    const dotWrapper = document.createElement('div');
    dotWrapper.className = 'dot-wrapper';
    dotWrapper.dataset.index = index;
    dotWrapper.style.cssText = `
      cursor: pointer;
      width: 10px;
      height: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    `;
    
    const svgImg = document.createElement('img');
    svgImg.className = 'dot-svg';
    svgImg.alt = `Dot ${index + 1}`;
    svgImg.src = index === currentIndex ? dots.active : dots.disabled;
    svgImg.style.cssText = 'width: 100%; height: 100%; transition: all 0.3s ease;';
    
    dotWrapper.addEventListener('click', () => updateSlider(index));
    
    if (index !== currentIndex) {
      dotWrapper.addEventListener('mouseenter', () => {
        svgImg.style.opacity = '0.5';
      });
      
      dotWrapper.addEventListener('mouseleave', () => {
        svgImg.style.opacity = '1';
      });
    }
    
    dotWrapper.appendChild(svgImg);
    dotsContainer.appendChild(dotWrapper);
  });
}

function updateDots() {
  const dotWrappers = document.querySelectorAll('.dot-wrapper');
  
  dotWrappers.forEach((wrapper, index) => {
    const svgImg = wrapper.querySelector('img.dot-svg');
    if (svgImg) {
      svgImg.src = index === currentIndex ? dots.active : dots.disabled;
      svgImg.style.transform = 'scale(1)';
    }
  });
}

function renderProjectInfo() {
    
    const data = dataset[currentIndex];
    const mainTextEl = document.getElementById('mainText');
    const subTextEl = document.getElementById('subTextContainer');
    
    const {mainText, city, apArea, repTime, repCost} = data;
    
    mainTextEl.innerHTML = mainText;
    
    subTextEl.innerHTML = `
        <div class="sub-c"> 
            <h4>city:</h4>
            <div class="val-sub-txt">${city}</div>
        </div>
        <div class="sub-c"> 
            <h4>apartment area:</h4>
            <div class="val-sub-txt">${apArea}</div>
        </div>
        <div class="sub-c"> 
            <h4>repair time:</h4>
            <div class="val-sub-txt">${repTime}</div>
        </div>
        <div class="sub-c"> 
            <h4>repair cost:</h4>
            <div class="val-sub-txt">${repCost}</div>
        </div>
    `;
}

function updateSlider(index) {
    if (index < 0 || index >= dataset.length) return;

    currentIndex = index;

    const tabs = document.querySelectorAll('#sld-name span');
    tabs.forEach((tab, i) => {
        tab.classList.toggle('active', i === index);
    });

    updateDots();
    renderPics();
    renderProjectInfo();
}

function setupArrows() {
    const leftArrow = document.querySelector('.arr-left');
    const rightArrow = document.querySelector('.arr-right');

    if (leftArrow) {
    leftArrow.addEventListener('click', () => {
        const newIndex = currentIndex === 0 ? dataset.length - 1 : currentIndex - 1;
        updateSlider(newIndex);
    });
    }
  
    if (rightArrow) {
        rightArrow.addEventListener('click', () => {
            const newIndex = currentIndex === dataset.length - 1 ? 0 : currentIndex + 1;
            updateSlider(newIndex);
    });
    }
}