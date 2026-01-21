// Melih & Ayşe Takım Projesi - JavaScript
// Yapılacaklar listesi uygulaması

// DOM elementlerini seç
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

// Görev sayacını güncelle
function updateTaskCount() {
    const totalTasks = taskList.children.length;
    const completedTasks = taskList.querySelectorAll('.task-checkbox:checked').length;
    taskCount.textContent = `${totalTasks} (${completedTasks} tamamlandı)`;
}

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
        <input type="checkbox" class="task-checkbox">
        <span>${taskText}</span>
        <button class="delete-btn" onclick="deleteTask(this)">Sil</button>
    `;
    
    // Checkbox event listener ekle
    const checkbox = li.querySelector('.task-checkbox');
    checkbox.addEventListener('change', function() {
        const span = this.nextElementSibling;
        if (this.checked) {
            span.classList.add('completed');
        } else {
            span.classList.remove('completed');
        }
        updateTaskCount();
    });
    
    // Listeye ekle
    taskList.appendChild(li);
    
    // Input'u temizle
    taskInput.value = '';
    
    // Sayacı güncelle
    updateTaskCount();
}

// Görev silme fonksiyonu
function deleteTask(button) {
    const li = button.parentElement;
    taskList.removeChild(li);
    
    // Sayacı güncelle
    updateTaskCount();
}

// Event listener'lar
addBtn.addEventListener('click', addTask);

// Enter tuşu ile de ekleme yapabilsin
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Sayfa yüklendiğinde sayacı başlat
updateTaskCount();

// Tümünü temizle butonu
const clearAllBtn = document.getElementById('clearAllBtn');
clearAllBtn.addEventListener('click', function() {
    if (confirm('Tüm görevleri silmek istediğinize emin misiniz?')) {
        taskList.innerHTML = '';
        updateTaskCount();
    }
});
console.log("BUG");
// More code
console.log("BUG");
// More code
change in test
change in main
