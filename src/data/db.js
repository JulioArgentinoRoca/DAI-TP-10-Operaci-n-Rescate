const users = [
  {
    id: "1",
    name: "Admin",
    email: "admin@market.local",
    password: "$2a$10$YXBYgJWCI29z707PwPWCRuTbXrEVlJbXCrVbppol5lh9AC29j2DTW",
    role: "admin"
  }
];

//og admin password: "$2a$10$RN6I0Qn3xwA4fMsFvP5x0.KYjRzCQXDpUe1koXSPoaqe7iT730cdG"
//new fake admin password: 1234 --> $2a$10$YXBYgJWCI29z707PwPWCRuTbXrEVlJbXCrVbppol5lh9AC29j2DTW

module.exports = {
  users
};
