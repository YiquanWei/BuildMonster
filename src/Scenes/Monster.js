class Monster extends Phaser.Scene {
    constructor() 
    {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() 
    {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() 
    {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        
        my.sprite.eye = this.add.sprite(this.bodyX, this.bodyY - 30, "monsterParts", "eye_human_red.png");
        
        //mouth
        my.sprite.smile = this.add.sprite(this.bodyX, this.bodyY + 35, "monsterParts", "mouth_closed_happy.png");
        my.sprite.fangs = this.add.sprite(this.bodyX, this.bodyY + 35, "monsterParts", "mouth_closed_fangs.png");
        my.sprite.fangs.visible = false;

        // legs
        my.sprite.leftLeg = this.add.sprite(this.bodyX - 30, this.bodyY + 100, "monsterParts", "leg_greenA.png");
        my.sprite.rightLeg = this.add.sprite(this.bodyX + 30, this.bodyY + 100, "monsterParts", "leg_greenA.png");
        my.sprite.rightLeg.flipX = true;
        
        // arms
        my.sprite.leftArm = this.add.sprite(this.bodyX + 100, this.bodyY + 40, "monsterParts", "arm_greenA.png");
        my.sprite.rightArm = this.add.sprite(this.bodyX - 100, this.bodyY + 40, "monsterParts", "arm_greenA.png");
        my.sprite.rightArm.flipX = true;

        // Horns
        my.sprite.leftHorn = this.add.sprite(this.bodyX + 40, this.bodyY - 95, "monsterParts", "detail_white_horn_large.png");
        my.sprite.rightHorn = this.add.sprite(this.bodyX - 40, this.bodyY - 95, "monsterParts", "detail_white_horn_large.png");
        my.sprite.rightHorn.flipX = true;

        // Ears
        my.sprite.leftEar = this.add.sprite(this.bodyX + 60, this.bodyY - 65, "monsterParts", "detail_green_ear.png");
        my.sprite.rightEar = this.add.sprite(this.bodyX - 60, this.bodyY - 65, "monsterParts", "detail_green_ear.png");
        my.sprite.rightEar.flipX = true;

        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyF = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        
    }

    update()
    {
        let my = this.my;    // create an alias to this.my for readability

        if (Phaser.Input.Keyboard.JustDown(this.keyS)) 
        {
            my.sprite.smile.visible = true;
            my.sprite.fangs.visible = false;
        }

        if (Phaser.Input.Keyboard.JustDown(this.keyF)) 
        {
            my.sprite.smile.visible = false;
            my.sprite.fangs.visible = true;
        }

        if (this.keyA.isDown && !this.keyD.isDown) 
        {
            for (let part in my.sprite) 
            {
                my.sprite[part].x -= 2;
            }
        }

        if (this.keyD.isDown && !this.keyA.isDown) 
        {
            for (let part in my.sprite) 
            {
                my.sprite[part].x += 2;
            }
        }
    }

}