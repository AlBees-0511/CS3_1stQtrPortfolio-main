function drag() {
    const { Engine, Render, Runner, Bodies, Composite, MouseConstraint, Mouse } = Matter;
        // 1. Setup the Engine & World
        const engine = Engine.create();
        const render = Render.create({
            element: document.body,
            engine: engine,
            options: { width: window.innerWidth, height: window.innerHeight, wireframes: false }
        });

        // 2. Create the Physical Objects
        const box = Bodies.rectangle(400, 200, 80, 80, { 
            render: { fillStyle: '#3498db' },
            restitution: 1 // Adds bounciness
        });

        const box2 = Bodies.rectangle(400, 200, 80, 80, { 
            render: { fillStyle: '#3498db' },
            restitution: 1 // Adds bounciness
        });

        const box3 = Bodies.rectangle(400, 200, 80, 80, { 
            render: { fillStyle: '#3498db' },
            restitution: 1 // Adds bounciness
        });

        const round = Bodies.circle(500, 100, 40, { 
            render: { fillStyle: '#e74c3c' },
            restitution: 1 // More bouncy
        });
        
        const ground = Bodies.rectangle(window.innerWidth/2, window.innerHeight, window.innerWidth, 60, { isStatic: true });
        const wallLeft = Bodies.rectangle(0, window.innerHeight/2, 60, window.innerHeight, { isStatic: true });
        const wallRight = Bodies.rectangle(window.innerWidth, window.innerHeight/2, 60, window.innerHeight, { isStatic: true });

        // 3. Add Dragging Functionality (Mouse Constraint)
        const mouse = Mouse.create(render.canvas);
        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: { stiffness: 0.2, render: { visible: false } }
        });

        // Add everything to the world and run
        Composite.add(engine.world, [round, box, box2, box3, ground, wallLeft, wallRight, mouseConstraint]);
        Render.run(render);
}