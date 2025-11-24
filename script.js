  const container = document.getElementById('decorScroll');
  const cloneCards = () => {
  const cards = container.querySelectorAll('.decor-card');
    cards.forEach(card => {
  const clone = card.cloneNode(true);
  container.appendChild(clone);
    });
  };
  function scrollDecor(scrollOffset) {
    container.scrollBy({
      left: scrollOffset,
      behavior: 'smooth'
    });
  }
  function startAutoScroll() {
    setInterval(() => {
      container.scrollBy({ left: 1, behavior: 'smooth' });
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 5) {
        container.scrollLeft = 0;
      }
    }, 20);
  }

  const eventDate = new Date("2025-12-31T23:59:59").getTime();
  const countdownFunc = setInterval(function () {
  const now = new Date().getTime();
  const timeLeft = eventDate - now;
  if (timeLeft < 0) {
    clearInterval(countdownFunc);
    document.getElementById("countdown").innerHTML = "<strong>Offer Expired!</strong>";
    return;
  }
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
  document.getElementById("days").textContent = days.toString().padStart(2, '0');
  document.getElementById("hours").textContent = hours.toString().padStart(2, '0');
  document.getElementById("minutes").textContent = minutes.toString().padStart(2, '0');
  document.getElementById("seconds").textContent = seconds.toString().padStart(2, '0');
}, 1000);

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const formCard = document.querySelector(".ss-form-card");

  formCard.style.opacity = "0";
  formCard.style.transition = "opacity 0.5s ease";
  setTimeout(() => {
    formCard.innerHTML = `
      <div style="text-align:center; padding:40px;">
        <h2>Submission Successful Wait For The Call</h2>
        <p>Thank you for booking a call with SS Events.<br> We’ll contact you shortly!</p>
      </div>
    `;
    formCard.style.opacity = "1";
  }, 500);
});

  window.addEventListener('load', () => {
    cloneCards();
    cloneCards(); 
    startAutoScroll();
  });

  (function(){
    const form = document.getElementById('addMemberForm');
    const nameInput = document.getElementById('memberName');
    const roleInput = document.getElementById('memberRole');
    const imageInput = document.getElementById('memberImage');
    const grid = document.getElementById('membersGrid');

    let members = [];

    function initials(name){
      return (name || '').split(' ')
        .filter(Boolean)
        .map(n => n[0].toUpperCase())
        .slice(0,2)
        .join('');
    }

    function render(){
      grid.innerHTML = '';
      if(members.length === 0){
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.textContent = 'No team members yet. Use the form above to add members.';
        grid.appendChild(empty);
        return;
      }

      members.forEach((m, idx) => {
        const card = document.createElement('div');
        card.className = 'member-card';
        card.setAttribute('data-index', idx);

        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        if(m.image){
          const img = document.createElement('img');
          img.src = m.image;
          img.alt = m.name + ' photo';
          img.onerror = () => {
            avatar.textContent = initials(m.name);
            avatar.style.background = '#f1f3ff';
          };
          avatar.appendChild(img);
        } else {
          avatar.textContent = initials(m.name);
        }

        const info = document.createElement('div');
        info.className = 'member-info';
        const nm = document.createElement('p');
        nm.className = 'member-name';
        nm.textContent = m.name;
        const role = document.createElement('p');
        role.className = 'member-role';
        role.textContent = m.role;
        info.appendChild(nm);
        info.appendChild(role);

        const actions = document.createElement('div');
        actions.className = 'card-actions';
        const del = document.createElement('button');
        del.className = 'btn-delete';
        del.type = 'button';
        del.setAttribute('aria-label', `Delete ${m.name}`);
        del.textContent = 'Delete';
        del.addEventListener('click', () => deleteMember(idx));
        actions.appendChild(del);

        card.appendChild(avatar);
        card.appendChild(info);
        card.appendChild(actions);
        grid.appendChild(card);
      });
    }

    function addMember(member){
      member.name = (member.name || '').trim();
      member.role = (member.role || '').trim();
      if(!member.name || !member.role) return false;
      members.push(member);
      render();
      return true;
    }

    function deleteMember(index){
      if(index < 0 || index >= members.length) return;
      members.splice(index, 1);
      render();
    }
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const newMember = {
        name: nameInput.value,
        role: roleInput.value,
        image: imageInput.value || ''
      };

      const ok = addMember(newMember);
      if(!ok){
        alert('Please enter both Name and Role.');
        return;
      }

      nameInput.value = '';
      roleInput.value = '';
      imageInput.value = '';
      nameInput.focus();
    });
    members.push(
      { name: 'mattam srinu', role: 'Event Manager', image: '' },
      { name: 'mattam ramu', role: 'Logistics Lead', image: '' }
    );
    render();
    window._teamSection = { addMember, deleteMember, getMembers: () => members };
  })();