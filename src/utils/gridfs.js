const mongoose = require('mongoose');

// Uploaded media lives in MongoDB (GridFS) so it survives restarts and redeploys
// on hosts with a temporary disk (e.g. Render). Files are stored under the name
// "<folder>/<filename>", e.g. "images/1796284078526-536361.png".
const getBucket = () =>
  new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'media' });

const findByName = async (name) => {
  const files = await getBucket().find({ filename: name }).limit(1).toArray();
  return files[0] || null;
};

const deleteByName = async (name) => {
  const file = await findByName(name);
  if (!file) return false;
  await getBucket().delete(file._id);
  return true;
};

module.exports = { getBucket, findByName, deleteByName };
