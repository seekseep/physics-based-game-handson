// スタート画面。効果音・BGM の ON/OFF を切り替えて localStorage に保存する。

class StartScene extends Phaser.Scene {
  constructor() {
    super('Start');
  }

  create() {
    this.add
      .text(200, 180, 'スイカゲーム風', {
        fontSize: '32px',
        color: '#8b5a2b',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    const startText = this.add
      .text(200, 290, '▶ スタート', {
        fontSize: '28px',
        color: '#ffffff',
        backgroundColor: '#e08e3c',
        padding: { x: 24, y: 12 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });
    startText.on('pointerdown', () => this.scene.start('Game'));

    // 設定トグル（クリックで ON/OFF を切り替えて localStorage に保存）
    this.makeToggle(200, 400, '効果音', 'suika-sfx');
    this.makeToggle(200, 450, 'BGM', 'suika-bgm');
  }

  makeToggle(x, y, label, key) {
    const text = this.add
      .text(x, y, '', {
        fontSize: '22px',
        color: '#333333',
        backgroundColor: '#f0e6d2',
        padding: { x: 16, y: 8 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    // 現在の設定を表示に反映する（未設定なら ON 扱い）
    const render = () => {
      const on = localStorage.getItem(key) !== 'off';
      text.setText(label + ': ' + (on ? 'ON' : 'OFF'));
      text.setColor(on ? '#27ae60' : '#999999');
    };
    render();

    text.on('pointerdown', () => {
      const on = localStorage.getItem(key) !== 'off';
      localStorage.setItem(key, on ? 'off' : 'on'); // 反転して保存
      render();
    });
  }
}
