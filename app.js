// Melih & Ayşe Takım Projesi - JavaScript
// Yapılacaklar listesi uygulaması

// DOM elementlerini seç
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Görev ekle fonksiyonu
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Lütfen bir görev girin!');
        return;
    }
    
    // Yeni liste öğesi oluştur
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" onclick="deleteTask(this)">Sil</button>
    `;
    
    // Listeye ekle
    taskList.appendChild(li);
    
    // Input'u temizle
    taskInput.value = '';
}

// Görev silme fonksiyonu
function deleteTask(button) {
    const li = button.parentElement;
    taskList.removeChild(li);
}

// Event listener'lar
addBtn.addEventListener('click', addTask);

// Enter tuşu ile de ekleme yapabilsin
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});
