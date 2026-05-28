const usersData = {

  satya: {
    name: "Satya",
    bio: "Frontend Developer",
    location: "Hyderabad",
    company: "Google",
    followers: 120,
    following: 80,

    repos: [
      {
        id: 1,
        name: "React App",
        language: "JavaScript",
        stars: 15
      },
      {
        id: 2,
        name: "Portfolio Website",
        language: "React",
        stars: 10
      }
    ],

    followersList: [
      { id: 1, name: "sai" },
      { id: 2, name: "mani" }
    ]
  },


  sai: {
    name: "Sai",
    bio: "Backend Developer",
    location: "Bangalore",
    company: "Microsoft",
    followers: 90,
    following: 50,

    repos: [
      {
        id: 1,
        name: "Node API",
        language: "Node.js",
        stars: 20
      }
    ],

    followersList: [
      { id: 1, name: "satya" }
    ]
  },


  mani: {
    name: "Mani",
    bio: "Full Stack Developer",
    location: "Chennai",
    company: "Amazon",
    followers: 150,
    following: 100,

    repos: [
      {
        id: 1,
        name: "E-Commerce App",
        language: "React",
        stars: 30
      }
    ],

    followersList: [
      { id: 1, name: "abhi" }
    ]
  },


  aakash: {
    name: "Aakash",
    bio: "Java Developer",
    location: "Mumbai",
    company: "Infosys",
    followers: 60,
    following: 40,

    repos: [
      {
        id: 1,
        name: "Banking System",
        language: "Java",
        stars: 8
      }
    ],

    followersList: [
      { id: 1, name: "sai" }
    ]
  },


  abhi: {
    name: "Abhi",
    bio: "Python Developer",
    location: "Delhi",
    company: "TCS",
    followers: 75,
    following: 55,

    repos: [
      {
        id: 1,
        name: "Machine Learning App",
        language: "Python",
        stars: 18
      }
    ],

    followersList: [
      { id: 1, name: "mani" }
    ]
  }

};

export default usersData;