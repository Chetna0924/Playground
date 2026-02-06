import Profile from "../models/profile.js";

// Create Profile
export const createProfile = async (req, res) => {
  try {
    const existing = await Profile.findOne();
    if (existing) {
      return res.status(400).json({ message: "Profile already exists" });
    }

    const profile = await Profile.create(req.body);
    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Profile
export const getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Profile
export const updateProfile = async (req, res) => {
  try {
    const updated = await Profile.findOneAndUpdate(
      {},
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search Projects by Skill
export const getProjectsBySkill = async (req, res) => {
  try {
    const { skill } = req.query;
    const profile = await Profile.findOne();

    const filtered = profile.projects.filter(p =>
      profile.skills.includes(skill)
    );

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Top Skills
export const getTopSkills = async (req, res) => {
  try {
    const profile = await Profile.findOne();
    res.json(profile.skills.slice(0, 5));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// General Search
export const search = async (req, res) => {
  try {
    const { q } = req.query;
    const profile = await Profile.findOne();

    const result = {
      name: profile.name.includes(q) ? profile.name : null,
      skills: profile.skills.filter(s => s.toLowerCase().includes(q.toLowerCase())),
      projects: profile.projects.filter(p =>
        p.title.toLowerCase().includes(q.toLowerCase())
      )
    };

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
