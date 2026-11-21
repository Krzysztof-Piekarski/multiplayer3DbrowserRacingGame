export class Config{
    static PORT = 3000;
    static TICK_RATE = 20;
    static RESOLUTION_DOWNGRADE = 2;

    static INIT_X_POS = -60.33;
    static INIT_Z_POS = 255.05;
    static INIT_ROTATION = 0.01;
    static INIT_SEGMENT = 15;

    static ROAD_WIDTH = 20;
    static ROAD_Y = -0.1;
    static TOTAL_LAPS = 2;

    static MAX_SPEED = 44;
    static ACCELERATION = 20;
    static FRICTION = 6;
    static TURN_RATE = 2;
    static RESPONSE = 10;

    static CAR_DIAMETER = 10;
    static COLLISION_PUSH = 10;

    static GRAVITY = 36;
    static RESPAWN_HEIGHT = -40;

    static GAME_STATE = {
        LOBBY: 'lobby',
        RACE: 'race',
        FINISHED: 'finished'
    };
}