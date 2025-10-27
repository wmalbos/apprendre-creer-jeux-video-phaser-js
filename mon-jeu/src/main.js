import Phaser from 'phaser';

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#87CEEB',
    scene: {
        create() {
            console.log('Phaser prêt !');
        }
    }
};

new Phaser.Game(config);
