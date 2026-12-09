const mongoose = require('mongoose');

// Reusable list-item shapes (each keeps its own _id for edit/delete)
const cardSchema = new mongoose.Schema({
  icon:  { type: String, default: 'verified' },   // key from the frontend icon map
  title: { type: String, default: '' },
  desc:  { type: String, default: '' },
});

const locationSchema = new mongoose.Schema({
  area: { type: String, default: '' },
  type: { type: String, default: '' },
});
const teamSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  role: { type: String, default: '' },
  img:  { type: String, default: '' },
  bio:  { type: String, default: '' },
});

// Singleton document — key: 'about'
const aboutPageSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'about', unique: true },

    // Our Story (the page hero is fixed in the frontend and not stored here)
    storyLabel:     { type: String, default: '' },
    storyTitle:     { type: String, default: '' },
    storyTitleGold: { type: String, default: '' },
    storyText:      { type: String, default: '' },   // paragraphs separated by blank lines
    storyImage:     { type: String, default: '' },
    storyBadgeValue:{ type: String, default: '' },
    storyBadgeText: { type: String, default: '' },

    // Lists
    whyUs:          [cardSchema],
    team:           [teamSchema],
    locations:      [locationSchema],   // Areas We Serve

  },
  { timestamps: true }
);

module.exports = mongoose.model('AboutPage', aboutPageSchema);
