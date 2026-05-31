// 初始化测试数据
function initTestData() {
    // 检查是否已存在测试数据
    if (!localStorage.getItem('testUserInitialized')) {
        // 创建测试普通用户
        const testUser = {
            username: 'user123',
            password: '123456',
            email: 'user@test.com',
            role: 'user',
            registerDate: '2024-01-15'
        };
        
        // 创建测试管理员
        const testAdmin = {
            username: 'admin',
            password: 'admin123',
            email: 'admin@test.com',
            role: 'admin',
            registerDate: '2024-01-01'
        };
        
        // 存储到 localStorage
        localStorage.setItem('testUser', JSON.stringify(testUser));
        localStorage.setItem('testAdmin', JSON.stringify(testAdmin));
        localStorage.setItem('testUserInitialized', 'true');
        
        console.log('测试数据初始化完成');
        console.log('普通用户：username=user123, password=123456');
        console.log('管理员：username=admin, password=admin123');
    }
}

// 检查登录状态（仅检查，不跳转）
// 注意：此函数仅在 userindex.html 入口页面调用，其他页面不应调用
function checkLogin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    // 如果未登录，跳转到登录页
    if (!isLoggedIn) {
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
}

// 检查是否是管理员
function checkAdmin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userRole = localStorage.getItem('userRole');
    
    if (!isLoggedIn || userRole !== 'admin') {
        // 根据当前路径返回首页
        if (window.location.pathname.includes('/admin/')) {
            window.location.href = '../index.html';
        } else {
            window.location.href = 'userindex.html';
        }
        return false;
    }
    return true;
}

// 获取当前用户信息
function getCurrentUser() {
    const username = localStorage.getItem('username');
    const userRole = localStorage.getItem('userRole');
    
    if (!username) {
        return null;
    }
    
    return {
        username: username,
        role: userRole
    };
}

// 退出登录
function logout() {
    console.log('退出登录，清除所有状态...');
    
    // 清除所有登录相关数据
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('userRole');
    localStorage.removeItem('registerDate');
    
    // 强制跳转到主页（未登录状态）
    // 简单处理：直接跳转到项目根目录的 index.html
    window.location.href = '/Movie_Muse/index.html';
}

// 处理登录
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    
    console.log('尝试登录 - 用户名:', username, '密码:', password);
    
    // 获取测试数据
    const testUser = JSON.parse(localStorage.getItem('testUser'));
    const testAdmin = JSON.parse(localStorage.getItem('testAdmin'));
    
    console.log('测试数据 - 普通用户:', testUser, '管理员:', testAdmin);
    
    // 检查是否是管理员
    if (username === testAdmin.username && password === testAdmin.password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('registerDate', testAdmin.registerDate);
        console.log('管理员登录成功，跳转...');
        alert('管理员登录成功！');
        window.location.href = '../admin/admin-dashboard.html';
        return;
    }
    
    // 检查是否是普通用户
    if (username === testUser.username && password === testUser.password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        localStorage.setItem('userRole', 'user');
        localStorage.setItem('registerDate', testUser.registerDate);
        console.log('普通用户登录成功，跳转到 userindex.html');
        alert('登录成功！');
        window.location.href = 'userindex.html';
        return;
    }
    
    // 登录失败
    console.log('登录失败 - 用户名或密码错误');
    alert('用户名或密码错误！\n\n测试数据：\n普通用户：user123 / 123456\n管理员：admin / admin123');
}

// 处理注册
function handleRegister(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('两次输入的密码不一致！');
        return;
    }
    
    if (password.length < 6) {
        alert('密码长度不能少于 6 位！');
        return;
    }
    
    // 保存注册信息（临时存储，实际应该保存到数据库）
    const newUser = {
        username: username,
        password: password,
        email: email,
        role: 'user',
        registerDate: new Date().toISOString().split('T')[0]
    };
    
    localStorage.setItem('newUser', JSON.stringify(newUser));
    
    alert('注册成功！请使用刚注册的账号登录。\n\n账号：' + username + '\n密码：' + password);
    window.location.href = 'login.html';
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initTestData();
});
