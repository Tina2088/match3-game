// 游戏核心逻辑
class Match3Game {
    constructor() {
        this.boardSize = 8; // 8x8 游戏板
        this.numTypes = 6; // 6种元素类型
        this.board = [];
        this.selectedCell = null;
        this.score = 0;
        this.moves = 0;
        this.maxMoves = 30;
        this.level = 1;
        this.targetScore = 1000;
        this.isPaused = false;
        this.isAnimating = false;
        this.comboMultiplier = 1;
        this.isFirstGame = !localStorage.getItem('hasPlayedBefore');

        this.elements = ['🍎', '🍋', '🍇', '🍊', '🍓', '🍉'];
    }

    // 初始化游戏
    init() {
        this.createBoard();
        this.renderBoard();
        this.updateUI();

        // 如果是首次游戏，显示新手引导
        if (this.isFirstGame) {
            setTimeout(() => this.showTutorial(), 1000);
        }
    }

    // 创建游戏板
    createBoard() {
        this.board = [];
        for (let row = 0; row < this.boardSize; row++) {
            this.board[row] = [];
            for (let col = 0; col < this.boardSize; col++) {
                this.board[row][col] = this.getRandomType();
            }
        }

        // 确保初始状态没有可消除的组合
        this.removeInitialMatches();
    }

    // 获取随机元素类型
    getRandomType() {
        return Math.floor(Math.random() * this.numTypes);
    }

    // 移除初始匹配
    removeInitialMatches() {
        let hasMatches = true;
        let iterations = 0;
        const maxIterations = 100;

        while (hasMatches && iterations < maxIterations) {
            hasMatches = false;
            iterations++;

            for (let row = 0; row < this.boardSize; row++) {
                for (let col = 0; col < this.boardSize; col++) {
                    const matches = this.findMatches(row, col);
                    if (matches.length >= 3) {
                        this.board[row][col] = this.getRandomType();
                        hasMatches = true;
                    }
                }
            }
        }
    }

    // 渲染游戏板
    renderBoard() {
        const gameBoard = document.getElementById('game-board');
        gameBoard.innerHTML = '';
        gameBoard.style.gridTemplateColumns = `repeat(${this.boardSize}, 1fr)`;

        // 计算合适的网格大小
        const maxSize = Math.min(window.innerWidth - 40, window.innerHeight - 300);
        const cellSize = Math.floor(maxSize / this.boardSize);
        gameBoard.style.width = `${cellSize * this.boardSize + 40}px`;
        gameBoard.style.height = `${cellSize * this.boardSize + 40}px`;

        for (let row = 0; row < this.boardSize; row++) {
            for (let col = 0; col < this.boardSize; col++) {
                const cell = document.createElement('div');
                cell.className = `cell cell-${this.board[row][col]}`;
                cell.dataset.row = row;
                cell.dataset.col = col;
                cell.textContent = this.elements[this.board[row][col]];

                cell.addEventListener('click', () => this.handleCellClick(row, col));

                // 触摸事件支持
                cell.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    this.handleCellClick(row, col);
                });

                gameBoard.appendChild(cell);
            }
        }
    }

    // 处理单元格点击
    handleCellClick(row, col) {
        if (this.isPaused || this.isAnimating) return;

        const cell = this.getCellElement(row, col);

        if (!this.selectedCell) {
            // 第一次选择
            this.selectedCell = { row, col };
            cell.classList.add('selected');
            audioManager.playSound('click');
        } else {
            // 第二次选择
            const prevCell = this.getCellElement(this.selectedCell.row, this.selectedCell.col);
            prevCell.classList.remove('selected');

            // 检查是否是相邻的单元格
            if (this.isAdjacent(this.selectedCell.row, this.selectedCell.col, row, col)) {
                this.swapCells(this.selectedCell.row, this.selectedCell.col, row, col);
            } else {
                // 重新选择新的单元格
                this.selectedCell = { row, col };
                cell.classList.add('selected');
                audioManager.playSound('click');
            }
        }
    }

    // 检查是否相邻
    isAdjacent(row1, col1, row2, col2) {
        const rowDiff = Math.abs(row1 - row2);
        const colDiff = Math.abs(col1 - col2);
        return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
    }

    // 交换单元格
    async swapCells(row1, col1, row2, col2) {
        this.isAnimating = true;

        // 交换数据
        const temp = this.board[row1][col1];
        this.board[row1][col1] = this.board[row2][col2];
        this.board[row2][col2] = temp;

        // 更新UI
        this.updateCell(row1, col1);
        this.updateCell(row2, col2);
        audioManager.playSound('swap');

        await this.sleep(300);

        // 检查是否有匹配
        const matches1 = this.findMatches(row1, col1);
        const matches2 = this.findMatches(row2, col2);

        if (matches1.length >= 3 || matches2.length >= 3) {
            // 有效移动
            this.moves++;
            this.updateUI();
            await this.processMatches();
        } else {
            // 无效移动，交换回来
            const temp = this.board[row1][col1];
            this.board[row1][col1] = this.board[row2][col2];
            this.board[row2][col2] = temp;
            this.updateCell(row1, col1);
            this.updateCell(row2, col2);
        }

        this.selectedCell = null;
        this.isAnimating = false;

        // 检查游戏是否结束
        this.checkGameEnd();
    }

    // 查找匹配
    findMatches(row, col) {
        const type = this.board[row][col];
        const matches = [{ row, col }];

        // 检查水平方向
        let left = col - 1;
        while (left >= 0 && this.board[row][left] === type) {
            matches.push({ row, col: left });
            left--;
        }

        let right = col + 1;
        while (right < this.boardSize && this.board[row][right] === type) {
            matches.push({ row, col: right });
            right++;
        }

        const horizontalMatches = matches.length >= 3 ? [...matches] : [];

        // 重置matches检查垂直方向
        matches.length = 0;
        matches.push({ row, col });

        let up = row - 1;
        while (up >= 0 && this.board[up][col] === type) {
            matches.push({ row: up, col });
            up--;
        }

        let down = row + 1;
        while (down < this.boardSize && this.board[down][col] === type) {
            matches.push({ row: down, col });
            down++;
        }

        const verticalMatches = matches.length >= 3 ? [...matches] : [];

        // 合并水平和垂直匹配
        const allMatches = [...horizontalMatches, ...verticalMatches];

        // 去重
        const uniqueMatches = [];
        const seen = new Set();
        for (const match of allMatches) {
            const key = `${match.row},${match.col}`;
            if (!seen.has(key)) {
                seen.add(key);
                uniqueMatches.push(match);
            }
        }

        return uniqueMatches;
    }

    // 处理所有匹配
    async processMatches() {
        let hasMatches = true;
        this.comboMultiplier = 1;

        while (hasMatches) {
            hasMatches = false;
            const allMatches = new Set();

            // 找出所有匹配
            for (let row = 0; row < this.boardSize; row++) {
                for (let col = 0; col < this.boardSize; col++) {
                    const matches = this.findMatches(row, col);
                    if (matches.length >= 3) {
                        hasMatches = true;
                        matches.forEach(m => allMatches.add(`${m.row},${m.col}`));
                    }
                }
            }

            if (hasMatches) {
                // 转换为数组
                const matchArray = Array.from(allMatches).map(key => {
                    const [row, col] = key.split(',').map(Number);
                    return { row, col };
                });

                // 播放匹配动画
                await this.animateMatches(matchArray);

                // 计算分数
                const points = matchArray.length * 10 * this.comboMultiplier;
                this.score += points;
                this.updateUI();

                // 显示分数粒子效果
                matchArray.forEach(match => {
                    this.createScoreParticle(match.row, match.col, points / matchArray.length);
                });

                // 播放音效
                if (this.comboMultiplier > 1) {
                    audioManager.playSound('combo');
                } else {
                    audioManager.playSound('match');
                }

                // 移除匹配的元素
                matchArray.forEach(match => {
                    this.board[match.row][match.col] = null;
                });

                // 下落和填充
                await this.applyGravity();
                this.comboMultiplier++;
                await this.sleep(200);
            }
        }

        this.comboMultiplier = 1;
    }

    // 匹配动画
    async animateMatches(matches) {
        matches.forEach(match => {
            const cell = this.getCellElement(match.row, match.col);
            if (cell) {
                cell.classList.add('matched');
            }
        });

        await this.sleep(500);
    }

    // 应用重力
    async applyGravity() {
        // 从下往上处理每一列
        for (let col = 0; col < this.boardSize; col++) {
            let emptySpaces = 0;

            // 从下往上扫描
            for (let row = this.boardSize - 1; row >= 0; row--) {
                if (this.board[row][col] === null) {
                    emptySpaces++;
                } else if (emptySpaces > 0) {
                    // 移动非空元素
                    this.board[row + emptySpaces][col] = this.board[row][col];
                    this.board[row][col] = null;
                }
            }

            // 填充顶部空位
            for (let row = 0; row < emptySpaces; row++) {
                this.board[row][col] = this.getRandomType();
            }
        }

        // 重新渲染
        this.renderBoard();
        await this.sleep(300);
    }

    // 创建分数粒子效果
    createScoreParticle(row, col, points) {
        const cell = this.getCellElement(row, col);
        if (!cell) return;

        const rect = cell.getBoundingClientRect();
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = `+${Math.round(points)}`;
        particle.style.cssText = `
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            color: #FFD700;
            font-size: 20px;
            font-weight: bold;
            --tx: ${(Math.random() - 0.5) * 100}px;
            --ty: ${-100 - Math.random() * 50}px;
        `;

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }

    // 获取单元格元素
    getCellElement(row, col) {
        return document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    }

    // 更新单元格
    updateCell(row, col) {
        const cell = this.getCellElement(row, col);
        if (cell) {
            cell.className = `cell cell-${this.board[row][col]}`;
            cell.textContent = this.elements[this.board[row][col]];
        }
    }

    // 更新UI
    updateUI() {
        document.getElementById('level-display').textContent = this.level;
        document.getElementById('score-display').textContent = this.score;
        document.getElementById('target-display').textContent = this.targetScore;
        document.getElementById('moves-display').textContent = this.maxMoves - this.moves;

        // 更新进度条
        const progress = Math.min((this.score / this.targetScore) * 100, 100);
        document.getElementById('progress-fill').style.width = `${progress}%`;
    }

    // 检查游戏结束
    checkGameEnd() {
        if (this.score >= this.targetScore) {
            // 成功完成关卡
            setTimeout(() => this.showResult(true), 500);
        } else if (this.moves >= this.maxMoves) {
            // 失败
            setTimeout(() => this.showResult(false), 500);
        }
    }

    // 显示结果
    showResult(success) {
        const resultScreen = document.getElementById('result-screen');
        const resultTitle = document.getElementById('result-title');
        const resultEmoji = document.getElementById('result-emoji');
        const finalScore = document.getElementById('final-score');

        if (success) {
            resultTitle.textContent = '关卡完成！';
            resultEmoji.textContent = '🎉';
            audioManager.playSound('success');

            // 保存最高分
            this.saveHighScore();
        } else {
            resultTitle.textContent = '游戏结束';
            resultEmoji.textContent = '😢';
            audioManager.playSound('fail');
        }

        finalScore.textContent = this.score;

        // 切换屏幕
        this.switchScreen('result-screen');
    }

    // 保存最高分
    saveHighScore() {
        const highScores = this.getHighScores();

        const newScore = {
            score: this.score,
            level: this.level,
            date: new Date().toLocaleDateString()
        };

        highScores.push(newScore);
        highScores.sort((a, b) => b.score - a.score);
        highScores.splice(10); // 只保留前10名

        localStorage.setItem('highScores', JSON.stringify(highScores));
    }

    // 获取最高分
    getHighScores() {
        const scores = localStorage.getItem('highScores');
        return scores ? JSON.parse(scores) : [];
    }

    // 下一关
    nextLevel() {
        this.level++;
        this.targetScore = Math.floor(this.targetScore * 1.5);
        this.maxMoves = 30;
        this.restartLevel();
    }

    // 重新开始关卡
    restartLevel() {
        this.score = 0;
        this.moves = 0;
        this.selectedCell = null;
        this.isPaused = false;
        this.isAnimating = false;
        this.comboMultiplier = 1;

        this.createBoard();
        this.renderBoard();
        this.updateUI();

        this.switchScreen('game-screen');
        this.closeModal('pause-modal');
    }

    // 暂停游戏
    pause() {
        this.isPaused = true;
        document.getElementById('pause-modal').classList.add('active');
    }

    // 继续游戏
    resume() {
        this.isPaused = false;
        this.closeModal('pause-modal');
    }

    // 切换屏幕
    switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // 关闭模态框
    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    // 显示新手引导
    showTutorial() {
        const overlay = document.getElementById('tutorial-overlay');
        const pointer = document.getElementById('tutorial-pointer');
        const text = document.getElementById('tutorial-text');

        overlay.classList.add('active');

        // 指向第一个单元格
        const firstCell = this.getCellElement(3, 3);
        if (firstCell) {
            const rect = firstCell.getBoundingClientRect();
            pointer.style.left = `${rect.left + rect.width / 2 - 30}px`;
            pointer.style.top = `${rect.top + rect.height / 2 - 30}px`;
        }

        text.style.left = '50%';
        text.style.top = '20%';
        text.style.transform = 'translateX(-50%)';
        text.innerHTML = '点击相邻的两个元素<br>进行交换，<br>组成3个或更多相同元素！';

        // 5秒后自动关闭
        setTimeout(() => {
            overlay.classList.remove('active');
            localStorage.setItem('hasPlayedBefore', 'true');
        }, 5000);

        // 点击关闭
        overlay.addEventListener('click', () => {
            overlay.classList.remove('active');
            localStorage.setItem('hasPlayedBefore', 'true');
        }, { once: true });
    }

    // 辅助函数：延迟
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// 全局游戏实例
let game = null;

// 界面控制函数
function startGame() {
    try {
        console.log('startGame 函数被调用');
        audioManager.playSound('click');
        game = new Match3Game();
        game.switchScreen('game-screen');
        game.init();
        console.log('游戏初始化成功');
    } catch (error) {
        console.error('startGame 错误:', error);
        alert('游戏启动失败: ' + error.message);
    }
}

function pauseGame() {
    audioManager.playSound('click');
    if (game) {
        game.pause();
    }
}

function resumeGame() {
    audioManager.playSound('click');
    if (game) {
        game.resume();
    }
}

function quitGame() {
    audioManager.playSound('click');
    if (confirm('确定要退出当前游戏吗？')) {
        backToStart();
    }
}

function nextLevel() {
    audioManager.playSound('click');
    if (game) {
        game.nextLevel();
    }
}

function restartLevel() {
    audioManager.playSound('click');
    if (game) {
        game.restartLevel();
    }
}

function backToStart() {
    audioManager.playSound('click');
    game = null;
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById('start-screen').classList.add('active');

    const modals = document.querySelectorAll('.modal');
    modals.forEach(m => m.classList.remove('active'));
}

function showLeaderboard() {
    audioManager.playSound('click');
    const modal = document.getElementById('leaderboard-modal');
    const list = document.getElementById('leaderboard-list');

    const highScores = game ? game.getHighScores() : JSON.parse(localStorage.getItem('highScores') || '[]');

    if (highScores.length === 0) {
        list.innerHTML = '<p class="text-gray-500 text-center py-8">暂无记录</p>';
    } else {
        list.innerHTML = highScores.map((score, index) => `
            <div class="leaderboard-item">
                <span>${index + 1}. 关卡 ${score.level}</span>
                <span class="font-bold">${score.score} 分</span>
            </div>
        `).join('');
    }

    modal.classList.add('active');
}

function closeLeaderboard() {
    audioManager.playSound('click');
    document.getElementById('leaderboard-modal').classList.remove('active');
}

function showSettings() {
    audioManager.playSound('click');
    document.getElementById('settings-modal').classList.add('active');
}

function closeSettings() {
    audioManager.playSound('click');
    document.getElementById('settings-modal').classList.remove('active');
}

// 设置监听
document.addEventListener('DOMContentLoaded', () => {
    const soundToggle = document.getElementById('sound-toggle');
    const musicToggle = document.getElementById('music-toggle');

    soundToggle.addEventListener('change', () => {
        audioManager.toggleSound();
    });

    musicToggle.addEventListener('change', () => {
        audioManager.toggleMusic();
    });

    // 阻止默认的触摸行为（防止页面滚动）
    document.body.addEventListener('touchmove', (e) => {
        if (e.target.closest('#game-board')) {
            e.preventDefault();
        }
    }, { passive: false });
});
