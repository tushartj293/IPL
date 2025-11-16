let teamArr = [
    {
        teamName        : 'Chennai Super Kings (CSK)',
        teamLogo        : 'image/team-logo/csk.png',
        bannerImg       : 'image/team-banner/r_g.jpeg',
        captaineName    : 'Ruturaj Gaikwad',
        primaryColor    : '#FEE600',
        secondaryColor  : '#1A3DBD',
        teamOwnerName   : 'CSK Cricket Ltd & India Cements',
        totalWinning    : '5 Time Win (2010, 2011, 2018, 2021, 2023)'
    },
    {
        teamName        : 'Mumbai Indians (MI)',
        teamLogo        : 'image/team-logo/mi.png',
        bannerImg       : 'image/team-banner/h_p.jpg',
        captaineName    : 'Hardik Pandya',
        primaryColor    : '#004BA0',
        secondaryColor  : '#D1AB3E',
        teamOwnerName   : 'Reliance Industries (Mukesh Ambani)',
        totalWinning    : '5 Time Win (2013, 2015, 2017, 2019, 2020)'
    },
    {
        teamName        : 'Kolkata Knight Riders (KKR)',
        teamLogo        : 'image/team-logo/kkr.svg',
        bannerImg       : 'image/team-banner/a_r.jpg',
        captaineName    : 'Ajinkya Rahane',
        primaryColor    : '#3A225D',
        secondaryColor  : '#D4AF37',
        teamOwnerName   : 'Shah Rukh Khan + Juhi Chawla + Mehta Group',
        totalWinning    : '3 Time Win (2012, 2014, 2024)'
    },
    {
        teamName        : 'Royal Challengers Bengaluru (RCB)',
        teamLogo        : 'image/team-logo/rcb.png',
        bannerImg       : 'image/team-banner/r_p.jpg',
        captaineName    : 'Faf du Plessis',
        primaryColor    : '#D71920',
        secondaryColor  : '#000000',
        teamOwnerName   : 'United Spirits',
        totalWinning    : '0 Time Win'
    },
    {
        teamName        : 'Sunrisers Hyderabad (SRH)',
        teamLogo        : 'image/team-logo/srh.png',
        bannerImg       : 'image/team-banner/p_c.jpg',
        captaineName    : 'Pat Cummins',
        primaryColor    : '#F26522',
        secondaryColor  : '#1C1C1C',
        teamOwnerName   : 'Sun Group (Kalanithi Maran)',
        totalWinning    : '1 Time Win (2016)'
    },
    {
        teamName        : 'Gujarat Titans (GT)',
        teamLogo        : 'image/team-logo/gt.svg',
        bannerImg       : 'image/team-banner/s_g.jpg',
        captaineName    : 'Shubman Gill',
        primaryColor    : '#0A1D37',
        secondaryColor  : '#B88A44',
        teamOwnerName   : 'CVC Capital',
        totalWinning    : '1 Time Win (2022)'
    },
    {
        teamName        : 'Lucknow Super Giants (LSG)',
        teamLogo        : 'image/team-logo/lsg.jpg',
        bannerImg       : 'image/team-banner/kl_r.jpg',
        captaineName    : 'KL Rahul',
        primaryColor    : '#0057E7',
        secondaryColor  : '#FFA500',
        teamOwnerName   : 'RPSG Group (Sanjiv Goenka)',
        totalWinning    : '0 Time Win'
    },
    {
        teamName        : 'Rajasthan Royals (RR)',
        teamLogo        : 'image/team-logo/rr.png',
        bannerImg       : 'image/team-banner/s_s.jpg',
        captaineName    : 'Sanju Samson',
        primaryColor    : '#EA1A7F',
        secondaryColor  : '#254AA5',
        teamOwnerName   : 'Manoj Badale',
        totalWinning    : '1 Time Win (2008)'
    },
    {
        teamName        : 'Punjab Kings (PBKS)',
        teamLogo        : 'image/team-logo/pb.svg',
        bannerImg       : 'image/team-banner/s_d.jpg',
        captaineName    : 'Shikhar Dhawan',
        primaryColor    : '#ED1B24',
        secondaryColor  : '#D6AF36',
        teamOwnerName   : 'Preity Zinta + Wadia Group + Mohit Burman',
        totalWinning    : '0 Time Win'
    },
    {
        teamName        : 'Delhi Capitals (DC)',
        teamLogo        : 'image/team-logo/dc.svg',
        bannerImg       : 'image/team-banner/rs_p.jpg',
        captaineName    : 'Rishabh Pant',
        primaryColor    : '#004C93',
        secondaryColor  : '#D71920',
        teamOwnerName   : 'JSW Group + GMR Group',
        totalWinning    : '0 Time Win'
    }
];

let teamLogoImg = document.querySelector('#teamLogoImg');
let teamName = document.querySelector('#teamName');
let captaineName = document.querySelector('#captaineName');
let ownerName = document.querySelector('#ownerName');
let totalWinning = document.querySelector('#totalWinning');
let btn = document.querySelector('.cta');  
let colorBoxes = document.querySelectorAll('.color-box');


btn.addEventListener('click',function(){
    let teams = teamArr[Math.floor(Math.random() * teamArr.length)];
    teamLogoImg.src = teams.teamLogo;
    teamName.innerHTML = teams.teamName;
    captaineName.innerHTML = teams.captaineName;
    ownerName.innerHTML = teams.teamOwnerName;
    totalWinning.innerHTML = teams.totalWinning;
    colorBoxes[0].style.background = teams.primaryColor;
    colorBoxes[1].style.background = teams.secondaryColor;
    document.querySelector('.banner-left img').src = teams.bannerImg;

    teamName.style.background = `linear-gradient(90deg, ${teams.primaryColor}, ${teams.secondaryColor})`;
    teamName.style.webkitBackgroundClip = "text";
    teamName.style.color = "transparent"; 
})
