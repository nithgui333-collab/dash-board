function switchTab(tabName) {
    // ===> count all app
    const apps = {
        home: document.getElementById('home-app'),
        todo: document.getElementById('todo-app'),
        quiz: document.getElementById('quiz-app'),
        profile: document.getElementById('profile-app'),
        coffee: document.getElementById('coffee-app'),
        crud: document.getElementById('crud-app')
    };

    // ===> nav all btn
    const navs = {
        home: document.getElementById('nav-home'),
        todo: document.getElementById('nav-todo'),
        quiz: document.getElementById('nav-quiz'),
        profile: document.getElementById('nav-profile'),
        coffee: document.getElementById('nav-coffee'),
        crud: document.getElementById('nav-crud')
    };

    //====> hiddent app
    for (let key in apps) {
        if (apps[key]) apps[key].style.display = 'none';
    }
    for (let key in navs) {
        if (navs[key]) navs[key].classList.remove('active');
    }

    //===> use toggle an app
    if (apps[tabName]) apps[tabName].style.display = 'block';
    if (navs[tabName]) navs[tabName].classList.add('active');

    //====> payload quiz
    if (tabName === 'quiz' && typeof loadQuiz === "function") {
        loadQuiz();
    }
}
