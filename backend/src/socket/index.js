const socketHandler = (io) => {
  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    // Client joins a FIR room to get live updates
    socket.on('join_fir', (firId) => {
      socket.join(`fir:${firId}`);
      console.log(`Socket ${socket.id} joined room fir:${firId}`);
    });

    // Client leaves FIR room
    socket.on('leave_fir', (firId) => {
      socket.leave(`fir:${firId}`);
      console.log(`Socket ${socket.id} left room fir:${firId}`);
    });

    // Admin joins admin room for live new FIR alerts
    socket.on('join_admin', () => {
      socket.join('admin_room');
      console.log(`Admin socket ${socket.id} joined admin_room`);
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
};

module.exports = socketHandler;
