$(function () {
    const container = $('#container');
    const bird = $('#bird');
    const pole = $('.pole');
    const pole_1 = $('#pole_1');
    const pole_2 = $('#pole_2');
    const score = $('#score');
    const levelLabel = $('#level');
    const highScoreLabel = $('#high_score');
    const playBtn = $('#play_btn');
    const restartBtn = $('#restart_btn');

    const container_width = parseInt(container.width(), 10);
    const container_height = parseInt(container.height(), 10);
    const pole_initial_position = parseInt(pole.css('right'), 10);
    const pole_initial_height = parseInt(pole.css('height'), 10);
    const bird_left = parseInt(bird.css('left'), 10);
    const bird_height = parseInt(bird.height(), 10);

    const speed = 8;
    let level = 1;
    let current_interval = 40;
    let go_up = false;
    let up_interval = null;
    let the_game = null;
    let score_updated = false;
    let game_over = false;
    let is_playing = false;
    let is_paused = false;

    let high_score = 0;
    try {
        high_score = parseInt(localStorage.getItem('flappy_high_score') || '0', 10);
    } catch (err) {
        high_score = 0;
    }
    highScoreLabel.text('Best: ' + high_score);

    let audioCtx = null;
    function playBeep(freq, duration, type = 'sine') {
        try {
            if (!audioCtx) {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextClass) return;
                audioCtx = new AudioContextClass();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (err) {}
    }

    function updateHighScore(currentScore) {
        if (currentScore > high_score) {
            high_score = currentScore;
            highScoreLabel.text('Best: ' + high_score);
            try {
                localStorage.setItem('flappy_high_score', high_score);
            } catch (err) {
                // Bỏ qua nếu trình duyệt chặn localStorage
            }
        }
    }

    function playGame() {
        clearInterval(the_game);
        is_playing = true;
        game_over = false;

        the_game = setInterval(function () {
            if (is_paused) return;

            const bird_top = parseInt(bird.css('top'), 10);

            if (
                collision(bird, pole_1) ||
                collision(bird, pole_2) ||
                bird_top <= 0 ||
                bird_top > container_height - bird_height
            ) {
                playBeep(150, 0.3, 'sawtooth');
                stop_the_game();
                return;
            }

            let pole_current_position = parseInt(pole.css('right'), 10);

            if (pole_current_position > container_width - bird_left) {
                if (score_updated === false) {
                    const new_score = parseInt(score.text(), 10) + 1;
                    score.text(new_score);
                    score_updated = true;
                    updateHighScore(new_score);
                    playBeep(650, 0.1, 'triangle');

                    if (new_score >= 50) {
                        playBeep(880, 0.4, 'sine');
                        win_the_game();
                        return;
                    } else if (new_score >= 40 && level < 4) {
                        level = 4;
                        current_interval = 20;
                        levelLabel.text('Level: 4');
                        playBeep(780, 0.2, 'sine');
                        playGame();
                        return;
                    } else if (new_score >= 20 && level < 3) {
                        level = 3;
                        current_interval = 25;
                        levelLabel.text('Level: 3');
                        playBeep(740, 0.2, 'sine');
                        playGame();
                        return;
                    } else if (new_score >= 5 && level < 2) {
                        level = 2;
                        current_interval = 30;
                        levelLabel.text('Level: 2');
                        playBeep(700, 0.2, 'sine');
                        playGame();
                        return;
                    }
                }
            }

            if (pole_current_position > container_width) {
                const new_height = parseInt(Math.random() * 80, 10) - 40;
                pole_1.css('height', pole_initial_height + new_height);
                pole_2.css('height', pole_initial_height - new_height);
                score_updated = false;
                pole_current_position = pole_initial_position;
            }

            pole.css('right', pole_current_position + speed);

            if (go_up === false) {
                go_down();
            }
        }, current_interval);
    }

    playBtn.on('click', function () {
        $(this).hide();
        playGame();
    });

   
$(document).on('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.keyCode === 40) {
        e.preventDefault();
        if (is_playing && !game_over && !is_paused && go_up === false) {
            go_up = true;
            playBeep(420, 0.06, 'sine');
            clearInterval(up_interval);
            up_interval = setInterval(up, 30);
        }
    }
    if ((e.key === 'p' || e.key === 'P') && is_playing && !game_over) {
        is_paused = !is_paused;
        $('#pause_msg').toggle(is_paused);
    }
});

$(document).on('keyup', function (e) {
    if (e.key === 'ArrowDown' || e.keyCode === 40) {
        clearInterval(up_interval);
        up_interval = null;
        go_up = false;
    }
});

// Bổ sung thêm: Nhấp chuột / chạm vào khung game cũng điều khiển bay được
container.on('mousedown touchstart', function (e) {
    if ($(e.target).is('#play_btn')) return;
    e.preventDefault();
    if (is_playing && !game_over && !is_paused && go_up === false) {
        go_up = true;
        playBeep(420, 0.06, 'sine');
        clearInterval(up_interval);
        up_interval = setInterval(up, 30);
    }
});

$(document).on('mouseup touchend', function () {
    clearInterval(up_interval);
    up_interval = null;
    go_up = false;
});

    function go_down() {
        bird.css('top', parseInt(bird.css('top'), 10) + 6);
        bird.css('transform', 'rotate(25deg)');
    }

    function up() {
        bird.css('top', parseInt(bird.css('top'), 10) - 11);
        bird.css('transform', 'rotate(-15deg)');
    }

    function stop_the_game() {
        clearInterval(the_game);
        clearInterval(up_interval);
        up_interval = null;
        go_up = false;
        is_playing = false;
        game_over = true;
        restartBtn.slideDown();
    }

    function win_the_game() {
        clearInterval(the_game);
        clearInterval(up_interval);
        up_interval = null;
        go_up = false;
        is_playing = false;
        game_over = true;
        $('#win_msg').fadeIn();
        restartBtn.slideDown();
    }

    restartBtn.on('click', function () {
        location.reload();
    });

    function collision($div1, $div2) {
        const pad = 4;
        const x1 = $div1.offset().left + pad;
        const y1 = $div1.offset().top + pad;
        const h1 = $div1.outerHeight(true) - pad * 2;
        const w1 = $div1.outerWidth(true) - pad * 2;
        const b1 = y1 + h1;
        const r1 = x1 + w1;

        const x2 = $div2.offset().left;
        const y2 = $div2.offset().top;
        const h2 = $div2.outerHeight(true);
        const w2 = $div2.outerWidth(true);
        const b2 = y2 + h2;
        const r2 = x2 + w2;

        if (b1 < y2 || y1 > b2 || r1 < x2 || x1 > r2) {
            return false;
        }
        return true;
    }
});