// 全局导航切换
document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const category = tab.dataset.category;
        document.querySelectorAll('.category-section').forEach(section => {
            if (category === 'all') {
                section.classList.add('active');
            } else {
                section.classList.toggle('active', section.dataset.category === category);
            }
        });
    });
});

// #10 剧情双抉择选项
function selectChoice(btn) {
    const parent = btn.parentElement;
    parent.querySelectorAll('.btn-choice').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

// #11 语音触发
function playVoice(btn) {
    btn.classList.toggle('playing');
    setTimeout(() => btn.classList.remove('playing'), 2000);
}

// #12 长按交互
(function initLongPress() {
    const btn = document.getElementById('btnLongPress');
    if (!btn) return;
    
    let pressTimer;
    let progress = 0;
    const progressBar = btn.querySelector('.longpress-progress');
    
    function startPress(e) {
        e.preventDefault();
        progress = 0;
        btn.classList.remove('completed');
        
        pressTimer = setInterval(() => {
            progress += 2;
            if (progressBar) progressBar.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(pressTimer);
                btn.classList.add('completed');
                if (progressBar) progressBar.style.width = '0%';
            }
        }, 20);
    }
    
    function endPress() {
        clearInterval(pressTimer);
        if (progress < 100 && progressBar) {
            progressBar.style.width = '0%';
        }
    }
    
    btn.addEventListener('mousedown', startPress);
    btn.addEventListener('mouseup', endPress);
    btn.addEventListener('mouseleave', endPress);
    btn.addEventListener('touchstart', startPress);
    btn.addEventListener('touchend', endPress);
})();

// #13 章节跳转
function jumpChapter(btn) {
    btn.classList.add('jump');
    setTimeout(() => btn.classList.remove('jump'), 600);
}

// #15 点触玩法引导
function tapHint(btn) {
    btn.style.animation = 'none';
    btn.offsetHeight;
    btn.style.animation = 'breathe 2s ease-in-out infinite';
}

// #16 高亮指引
function highlightBtn(btn) {
    btn.style.animation = 'none';
    btn.offsetHeight;
    btn.style.animation = 'highlightFlash 1.5s ease-in-out infinite';
}

// #17 手势引导
function gestureTap(btn) {
    const arrow = btn.querySelector('.gesture-arrow');
    if (arrow) {
        arrow.style.animation = 'none';
        arrow.offsetHeight;
        arrow.style.animation = 'gesturePoint 1.5s ease-in-out infinite';
    }
}

// #18 投票组件
function vote(option, percent) {
    const parent = option.parentElement;
    parent.querySelectorAll('.vote-option').forEach(opt => opt.classList.remove('voted'));
    option.classList.add('voted');
}

// #21 角色立绘信息面板
function toggleCharacterPanel(panel) {
    panel.classList.toggle('expanded');
}

// #22 背包道具
function selectItem(item) {
    const parent = item.parentElement;
    parent.querySelectorAll('.inventory-item').forEach(i => i.classList.remove('selected'));
    item.classList.add('selected');
}

// #24 礼物投喂
function feedGift(feed) {
    feed.classList.add('fed');
    setTimeout(() => feed.classList.remove('fed'), 1000);
}

// #25 剧情分支选项卡
function switchBranch(tab, index) {
    const parent = tab.parentElement;
    parent.querySelectorAll('.branch-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
}

// #28 常规功能按钮
function normalClick(btn) {
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => btn.style.transform = '', 150);
}

// #37 倒计时
(function initCountdown() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;
    
    let time = 10;
    setInterval(() => {
        time--;
        if (time < 0) time = 10;
        countdownEl.textContent = time;
        countdownEl.classList.toggle('urgent', time <= 3);
    }, 1000);
})();

// #42 贴纸异形 Button
function stickerTap(btn) {
    btn.classList.add('tapped');
    setTimeout(() => btn.classList.remove('tapped'), 400);
}

// #43 场景门物件
function openDoor(btn) {
    btn.classList.toggle('open');
}

// #44 场景窗户
function tapWindow(btn) {
    btn.classList.add('tapped');
    setTimeout(() => btn.classList.remove('tapped'), 300);
}

// #45 礼物摆件
function giftObjTap(btn) {
    btn.classList.add('tapped');
    setTimeout(() => btn.classList.remove('tapped'), 600);
}

// #46 隐藏彩蛋
function revealEasterEgg(btn) {
    btn.classList.add('revealed');
    btn.textContent = '🎉';
    setTimeout(() => {
        btn.classList.remove('revealed');
        btn.textContent = '?';
    }, 2000);
}

// #47 求签
function shakeStick(btn) {
    btn.classList.add('shaken');
    setTimeout(() => btn.classList.remove('shaken'), 500);
}

// #48 运势签
function openLuckSlip(btn) {
    btn.classList.toggle('opened');
}

// #49 星座卡
function flipZodiac(card) {
    card.classList.toggle('flipped');
}

// #50 塔罗牌
function flipTarot(card) {
    card.classList.toggle('flipped');
}

// #51 转盘
function spinWheel(container) {
    const wheel = container.querySelector('.wheel');
    if (wheel && !wheel.classList.contains('spinning')) {
        wheel.classList.add('spinning');
        setTimeout(() => wheel.classList.remove('spinning'), 2000);
    }
}

// #52 水晶球
function gazeCrystal(ball) {
    ball.classList.toggle('gazing');
}

// #53 卦签
function drawHexagram(stick) {
    stick.classList.add('drawn');
    setTimeout(() => stick.classList.remove('drawn'), 500);
}

// #54 生肖卡
function revealAnimal(card) {
    card.classList.add('revealed');
    setTimeout(() => card.classList.remove('revealed'), 600);
}

// #55 祈福牌
function prayBoard(board) {
    board.classList.add('prayed');
    setTimeout(() => board.classList.remove('prayed'), 1000);
}

// #56 幸运签
function openLucky(slip) {
    slip.classList.toggle('opened');
}

// #57 占星盘
function spinAstro(chart) {
    chart.classList.toggle('spinning');
}

// #58 节气特效切换
(function initWeather() {
    const weather = document.getElementById('weatherEffect');
    if (!weather) return;
    
    const weathers = ['rain', 'snow'];
    let current = 0;
    
    weather.addEventListener('click', () => {
        current = (current + 1) % weathers.length;
        weather.className = 'weather-effect ' + weathers[current];
    });
})();

// #63 选项选中微动效
function microSelect(option) {
    option.classList.toggle('selected');
}

// #64 道具触碰
function touchItem(item) {
    item.classList.add('touched');
    setTimeout(() => item.classList.remove('touched'), 500);
}

// #03 打字机效果
(function initTypewriter() {
    const el = document.getElementById('narratorText');
    if (!el) return;

    const text = '夜幕降临，城市的灯火逐渐亮起...';
    let index = 0;

    function type() {
        if (index < text.length) {
            el.textContent += text.charAt(index);
            index++;
            setTimeout(type, 120);
        } else {
            setTimeout(() => {
                el.textContent = '';
                index = 0;
                type();
            }, 2000);
        }
    }

    setTimeout(type, 500);
})();

// #19 好感度数值动画
(function initAffection() {
    const valueEl = document.querySelector('.affection-value');
    if (!valueEl) return;
    
    const targetValue = parseInt(valueEl.dataset.value) || 78;
    let current = 0;
    const duration = 1500;
    const step = targetValue / (duration / 16);
    
    function update() {
        current += step;
        if (current >= targetValue) {
            current = targetValue;
            valueEl.textContent = current;
            return;
        }
        valueEl.textContent = Math.floor(current);
        requestAnimationFrame(update);
    }
    
    setTimeout(update, 500);
})();

// #66 马克杯饮用
function drinkMug(container) {
    container.classList.add('drinking');
    setTimeout(() => container.classList.remove('drinking'), 800);
}

// #67 智能手机
function togglePhone(phone) {
    phone.classList.toggle('on');
}

// #68 食物食用
function eatFood(item) {
    item.classList.add('eaten');
    setTimeout(() => item.classList.remove('eaten'), 1500);
}

// #69 雨伞
function toggleUmbrella(scene) {
    scene.classList.toggle('open');
}

// #70 手电筒
function toggleFlashlight(scene) {
    scene.classList.toggle('on');
}

// #71 钥匙和锁孔
(function initKeyLock() {
    const key = document.getElementById('keyItem');
    const lock = document.querySelector('.lock-hole');
    if (!key || !lock) return;

    key.addEventListener('click', () => {
        key.classList.add('unlocked');
        lock.classList.add('unlocked');
        setTimeout(() => {
            key.classList.remove('unlocked');
            lock.classList.remove('unlocked');
        }, 1000);
    });
})();

// #73 摇晃感应
function simulateShake(sensor) {
    sensor.classList.add('shaking');
    const card = sensor.querySelector('.shake-card');
    const emojis = ['🎴', '🃏', '🎭', '🎪', '🎯'];
    if (card) {
        card.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    }
    setTimeout(() => sensor.classList.remove('shaking'), 500);
}

// #74 摇奖机
function shakeLottery(machine) {
    machine.classList.add('shaking');
    const result = document.getElementById('lotteryResult');
    if (result) result.textContent = '';
    
    setTimeout(() => {
        machine.classList.remove('shaking');
        if (result) result.textContent = '中奖: ' + Math.floor(Math.random() * 3 + 1);
    }, 1500);
}

// #75 火柴
(function initMatch() {
    const scene = document.getElementById('matchScene');
    const stick = document.getElementById('matchStick');
    if (!scene || !stick) return;

    stick.addEventListener('click', () => {
        scene.classList.toggle('lit');
    });
})();

// #76 拼图
(function initPuzzle() {
    const game = document.getElementById('puzzleGame');
    if (!game) return;

    const pieces = game.querySelectorAll('.puzzle-piece');
    const slots = game.querySelectorAll('.puzzle-slot');

    pieces.forEach(piece => {
        piece.addEventListener('click', () => {
            const pieceIndex = piece.dataset.index;
            const slot = game.querySelector(`.puzzle-slot[data-index="${pieceIndex}"]`);
            
            if (slot && !slot.classList.contains('filled')) {
                slot.textContent = piece.textContent;
                slot.classList.add('filled');
                piece.classList.add('placed');
            }
        });
    });
})();

// #77 宝藏箱子长按解锁
(function initTreasureChest() {
    const chest = document.getElementById('treasureChest');
    if (!chest) return;

    let pressTimer;
    let progress = 0;
    const fill = document.getElementById('chestFill');

    function startPress(e) {
        e.preventDefault();
        if (chest.classList.contains('opened')) return;
        
        progress = 0;
        pressTimer = setInterval(() => {
            progress += 2;
            if (fill) fill.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(pressTimer);
                chest.classList.add('opened');
            }
        }, 20);
    }

    function endPress() {
        clearInterval(pressTimer);
        if (!chest.classList.contains('opened') && fill) {
            fill.style.width = '0%';
        }
    }

    chest.addEventListener('mousedown', startPress);
    chest.addEventListener('mouseup', endPress);
    chest.addEventListener('mouseleave', endPress);
    chest.addEventListener('touchstart', startPress);
    chest.addEventListener('touchend', endPress);
})();

// #78 长按进度条
(function initHoldProgress() {
    const container = document.getElementById('holdProgressContainer');
    if (!container) return;

    let pressTimer;
    let progress = 0;
    const fill = document.getElementById('holdFill');
    const reward = document.getElementById('holdReward');

    function startPress(e) {
        e.preventDefault();
        if (reward && reward.classList.contains('show')) return;
        
        progress = 0;
        if (reward) reward.classList.remove('show');
        
        pressTimer = setInterval(() => {
            progress += 2;
            if (fill) fill.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(pressTimer);
                if (reward) reward.classList.add('show');
            }
        }, 20);
    }

    function endPress() {
        clearInterval(pressTimer);
        if (progress < 100 && fill) {
            fill.style.width = '0%';
        }
    }

    container.addEventListener('mousedown', startPress);
    container.addEventListener('mouseup', endPress);
    container.addEventListener('mouseleave', endPress);
    container.addEventListener('touchstart', startPress);
    container.addEventListener('touchend', endPress);
})();

// #79 隐形热区
function revealCloud(scene) {
    scene.classList.toggle('revealed');
}

// #80 双指缩放
(function initPinchZoom() {
    const container = document.getElementById('pinchContainer');
    const target = document.getElementById('pinchTarget');
    if (!container || !target) return;

    container.addEventListener('click', () => {
        target.classList.toggle('zoomed');
    });
})();
