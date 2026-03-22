const Collaboration = require('../models/Collaboration');
const Notification = require('../models/Notification');
const User = require('../models/User');

// Create collaboration (invite doctors)
exports.createCollaboration = async (req, res) => {
  try {
    const { prescriptionId, collaboratorIds } = req.body;

    const collaboration = new Collaboration({
      prescription: prescriptionId,
      initiator: req.user.userId,
      collaborators: collaboratorIds.map(id => ({
        doctor: id,
        status: 'invited'
      }))
    });

    await collaboration.save();

    // Create notifications for collaborators
    for (const id of collaboratorIds) {
      const notification = new Notification({
        user: id,
        title: 'Collaboration Invitation',
        message: `${req.user.name} invited you to collaborate on a prescription`,
        type: 'collaboration_invite',
        relatedEntity: {
          entityType: 'Collaboration',
          entityId: collaboration._id
        }
      });
      await notification.save();

      const io = req.app.get('io');
      io.emit('collaboration_invite', {
        collaborationId: collaboration._id,
        from: req.user.name
      });
    }

    await collaboration.populate([
      { path: 'initiator', select: 'name' },
      { path: 'collaborators.doctor', select: 'name email' }
    ]);

    res.status(201).json(collaboration);
  } catch (error) {
    res.status(500).json({ message: 'Error creating collaboration', error: error.message });
  }
};

// Accept collaboration
exports.acceptCollaboration = async (req, res) => {
  try {
    const collaboration = await Collaboration.findById(req.params.id);
    if (!collaboration) {
      return res.status(404).json({ message: 'Collaboration not found' });
    }

    const collaborator = collaboration.collaborators.find(
      c => c.doctor.toString() === req.user.userId
    );

    if (!collaborator) {
      return res.status(403).json({ message: 'You are not invited to this collaboration' });
    }

    collaborator.status = 'accepted';
    collaborator.joinedAt = new Date();

    await collaboration.save();

    const io = req.app.get('io');
    io.emit('collaborator_joined', {
      collaborationId: collaboration._id,
      doctor: req.user.name
    });

    res.json(collaboration);
  } catch (error) {
    res.status(500).json({ message: 'Error accepting collaboration', error: error.message });
  }
};

// Add message to collaboration
exports.addMessage = async (req, res) => {
  try {
    const { content, messageType } = req.body;
    const collaboration = await Collaboration.findById(req.params.id);

    if (!collaboration) {
      return res.status(404).json({ message: 'Collaboration not found' });
    }

    const message = {
      sender: req.user.userId,
      content,
      messageType: messageType || 'comment',
      timestamp: new Date()
    };

    collaboration.messages.push(message);
    await collaboration.save();
    await collaboration.populate('messages.sender', 'name specialization');

    const io = req.app.get('io');
    io.emit('collaboration_message', {
      collaborationId: collaboration._id,
      message: {
        ...message,
        sender: req.user.name
      }
    });

    res.json(collaboration);
  } catch (error) {
    res.status(500).json({ message: 'Error adding message', error: error.message });
  }
};

// Get collaboration by prescription
exports.getCollaborationByPrescription = async (req, res) => {
  try {
    const collaboration = await Collaboration.findOne({ prescription: req.params.prescriptionId })
      .populate([
        { path: 'initiator', select: 'name email specialization' },
        { path: 'collaborators.doctor', select: 'name email specialization' },
        { path: 'messages.sender', select: 'name specialization' }
      ]);

    if (!collaboration) {
      return res.status(404).json({ message: 'No collaboration found' });
    }

    res.json(collaboration);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching collaboration', error: error.message });
  }
};

// Get all collaborations for user
exports.getUserCollaborations = async (req, res) => {
  try {
    const collaborations = await Collaboration.find({
      $or: [
        { initiator: req.user.userId },
        { 'collaborators.doctor': req.user.userId }
      ]
    }).populate([
      { path: 'initiator', select: 'name' },
      { path: 'prescription', select: 'diagnosis' },
      { path: 'collaborators.doctor', select: 'name' }
    ]);

    res.json(collaborations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching collaborations', error: error.message });
  }
};
