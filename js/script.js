const ids = ['fullname', 'email', 'phone', 'position', 'about']; const form = document.getElementById('form');

function e(id, m) { 
    document.getElementById(id).nextElementSibling.textContent = m
 }
function clearE() { 
    document.querySelectorAll('small').forEach(x => x.textContent = '')
 }
function show(d) { 
    ids.forEach(i => document.getElementById('v_' + i).textContent = d[i]); document.getElementById('resultCard').style.display = 'block' 
}
window.onload = () => {
     const s = sessionStorage.getItem('employeeData'); if (s) { 
        const d = JSON.parse(s);
         ids.forEach(i => document.getElementById(i).value = d[i]);
          show(d)
     } 
    }
form.onsubmit = (ev) => {
    ev.preventDefault(); clearE();
     let ok = true; 
     let d = {}; 
     ids.forEach(i => d[i] = document.getElementById(i).value.trim());
    if (d.fullname.length < 3) { 
        e('fullname', 'Minimum 3 characters'); ok = false 
    }
    if (!/^\S+@\S+\.\S+$/.test(d.email)) { 
        e('email', 'Invalid email'); ok = false
     }
    if (!/^\d{10,15}$/.test(d.phone)) { 
        e('phone', '10-15 digits'); ok = false
     }
    if (!d.position) { 
        e('position', 'Select a position'); ok = false 
    }
    if (d.about.length < 30) { 
        e('about', 'Minimum 30 characters'); ok = false 
    }
    if (!ok) return;
    sessionStorage.setItem('employeeData', JSON.stringify(d));
    document.getElementById('msg').textContent = 'Application submitted successfully!';
    show(d);
}
document.getElementById('clearSession').onclick = () => { 
    sessionStorage.clear();
     form.reset();
      document.getElementById('resultCard').style.display = 'none';
       document.getElementById('msg').textContent = 'Session cleared.';
     }