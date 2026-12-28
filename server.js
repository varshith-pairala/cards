const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const FLAGS = {
  IND:"🇮🇳", AUS:"🇦🇺", ENG:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", SA:"🇿🇦", NZ:"🇳🇿",
  PAK:"🇵🇰", SL:"🇱🇰", WI:"🌴", BAN:"🇧🇩", AFG:"🇦🇫",
  ZIM:"🇿🇼", IRE:"☘️", NED:"🇳🇱", SCO:"🏴󠁧󠁢󠁳󠁣󠁴󠁿", OMA:"🇴🇲"
};

// [name, country, role, matches, runs, hs, avg, wickets, bowlRuns, econ]
const PLAYERS_RAW = [
  ["Sachin Tendulkar","IND","Batter / AR",463,18426,200,44.83,154,6850,5.10],
  ["Virat Kohli","IND","Top-Order Batter",325,15449,183,58.74,5,680,6.16],
  ["Rohit Sharma","IND","Opening Batter",299,12470,264,49.28,9,533,5.24],
  ["MS Dhoni","IND","WK-Batter",350,10773,183,50.57,1,31,5.17],
  ["Sourav Ganguly","IND","Batter / AR",311,11363,183,41.02,100,3849,5.06],
  ["Rahul Dravid","IND","Batter",344,10889,153,39.16,4,170,5.48],
  ["Yuvraj Singh","IND","All-Rounder",304,8701,150,36.56,111,4294,5.10],
  ["Virender Sehwag","IND","Opening Batter",251,8273,219,35.05,96,3853,5.26],
  ["Shikhar Dhawan","IND","Opening Batter",167,6793,143,44.11,0,null,null],
  ["Suresh Raina","IND","Middle-Order",226,5615,116,35.31,36,1811,5.11],
  ["Ajay Jadeja","IND","Middle-Order",196,5359,119,37.47,20,1094,5.25],
  ["Gautam Gambhir","IND","Opening Batter",147,5238,150,39.68,0,13,13.00],
  ["Navjot Singh Sidhu","IND","Opening Batter",136,4413,134,37.08,0,3,4.50],
  ["Kapil Dev","IND","All-Rounder",225,3783,175,23.79,253,6945,3.71],
  ["Shubman Gill","IND","Opening Batter",72,3750,223,62.50,0,25,8.33],
  ["KL Rahul","IND","WK-Batter",104,3570,129,51.74,0,null,null],
  ["Shreyas Iyer","IND","Middle-Order",87,3203,128,43.88,0,39,6.32],
  ["Ravindra Jadeja","IND","All-Rounder",207,2862,87,32.89,232,8337,4.87],
  ["VVS Laxman","IND","Batter",86,2338,131,30.76,0,40,5.71],
  ["Hardik Pandya","IND","All-Rounder",94,1904,92,32.83,91,3231,5.60],
  ["Irfan Pathan","IND","All-Rounder",120,1544,83,23.39,173,5142,5.27],
  ["Ajit Agarkar","IND","Fast Bowler",191,1269,95,14.58,288,8021,5.07],
  ["Harbhajan Singh","IND","Spin Bowler",236,1237,49,13.30,269,8973,4.31],
  ["Axar Patel","IND","All-Rounder",79,992,64,23.07,86,2726,4.49],
  ["Anil Kumble","IND","Spin Bowler",271,938,26,10.53,337,10412,4.30],
  ["Rishabh Pant","IND","WK-Batter",31,871,125,33.50,0,null,null],
  ["Hemang Badani","IND","Middle-Order",40,867,100,33.34,3,149,4.88],
  ["Zaheer Khan","IND","Fast Bowler",200,792,34,12.00,282,8301,4.93],
  ["Suryakumar Yadav","IND","Middle-Order",37,773,72,25.77,0,17,8.50],
  ["Ravichandran Ashwin","IND","Spin All-Rounder",116,707,65,16.44,156,5180,4.93],
  ["Sunil Joshi","IND","Spin Bowler",69,584,61,17.17,69,2509,4.44],
  ["Manish Pandey","IND","Middle-Order",29,566,104,33.29,0,null,null],
  ["Kiran More","IND","WK-Batter",94,563,42,13.09,0,null,null],
  ["Bhuvneshwar Kumar","IND","Fast Bowler",121,552,53,14.15,141,4951,5.08],
  ["Washington Sundar","IND","All-Rounder",34,445,52,22.25,30,916,4.85],
  ["Syed Kirmani","IND","WK-Batter",49,373,48,20.72,0,null,null],
  ["Praveen Kumar","IND","Fast Bowler",68,292,54,13.90,77,2774,5.13],
  ["Mohammed Shami","IND","Fast Bowler",108,225,25,7.76,206,4955,5.58],
  ["Venkatesh Prasad","IND","Fast Bowler",161,221,19,6.90,196,6332,4.67],
  ["Kuldeep Yadav","IND","Spin Bowler",125,216,19,9.39,201,5487,5.12],
  ["Sanjay Bangar","IND","All-Rounder",15,180,57,13.84,7,384,5.21],
  ["Ramesh Powar","IND","Spin Bowler",31,163,54,11.64,34,1191,4.65],
  ["Ashish Nehra","IND","Fast Bowler",120,141,24,5.64,157,4981,5.20],
  ["Lakshmipathy Balaji","IND","Fast Bowler",30,120,21,12.00,34,1344,5.57],
  ["Jasprit Bumrah","IND","Fast Bowler",91,111,20,9.25,151,3585,4.58],
  ["Vinay Kumar","IND","Fast Bowler",31,86,27,9.55,38,1423,5.94],
  ["Umesh Yadav","IND","Fast Bowler",75,79,18,7.90,106,3565,6.01],
  ["Yuzvendra Chahal","IND","Spin Bowler",72,77,18,8.56,121,3283,5.27],
  ["Ishant Sharma","IND","Fast Bowler",80,72,13,4.80,115,3563,5.73],
  ["Mohammed Siraj","IND","Fast Bowler",51,57,9,7.12,77,1977,5.16],
  ["Pragyan Ojha","IND","Spin Bowler",18,46,16,23.00,21,652,4.46],
  ["Piyush Chawla","IND","Spin Bowler",25,38,13,5.43,32,1117,5.11],
  ["Mohit Sharma","IND","Fast Bowler",26,31,11,7.75,31,1020,5.45],
  ["Prasidh Krishna","IND","Fast Bowler",30,2,2,0.66,53,1436,5.98],
  ["Ricky Ponting","AUS","Batter",375,13704,164,42.03,3,104,4.16],
  ["Adam Gilchrist","AUS","WK-Batter",287,9619,172,35.89,0,null,null],
  ["Michael Clarke","AUS","Batter",245,7981,130,44.58,57,2146,4.98],
  ["David Warner","AUS","Opening Batter",161,6932,179,45.31,0,8,8.00],
  ["Matthew Hayden","AUS","Opening Batter",161,6133,181,43.80,0,18,18.00],
  ["David Boon","AUS","Batter",181,5964,122,37.04,0,86,6.29],
  ["Steve Smith","AUS","Batter",170,5800,164,43.28,28,971,5.41],
  ["Shane Watson","AUS","All-Rounder",190,5757,185,40.54,168,5342,4.96],
  ["Michael Hussey","AUS","Middle-Order",185,5442,109,48.15,2,235,5.87],
  ["Geoff Marsh","AUS","Opening Batter",117,4357,126,39.97,0,4,4.00],
  ["Glenn Maxwell","AUS","All-Rounder",149,3990,201,33.81,77,3644,5.46],
  ["Mark Taylor","AUS","Opening Batter",113,3514,105,32.23,0,null,null],
  ["Travis Head","AUS","Opening Batter",87,3280,154,42.60,28,1162,5.74],
  ["Brad Haddin","AUS","WK-Batter",126,3122,110,31.53,0,null,null],
  ["Shaun Marsh","AUS","Batter",73,2773,151,40.78,0,null,null],
  ["Cameron White","AUS","Middle-Order",91,2072,105,33.97,12,351,6.36],
  ["Marnus Labuschagne","AUS","Batter",72,1980,124,33.56,11,387,6.52],
  ["Usman Khawaja","AUS","Opening Batter",40,1554,104,42.00,0,null,null],
  ["Marcus Stoinis","AUS","All-Rounder",71,1495,146,26.70,48,2070,6.00],
  ["Simon Katich","AUS","Opening Batter",45,1324,107,35.78,0,null,null],
  ["Brett Lee","AUS","Fast Bowler",221,1176,59,17.81,380,8877,4.76],
  ["Shane Warne","AUS","Spin Bowler",194,1018,55,13.05,293,7541,4.25],
  ["Mitchell Johnson","AUS","Fast Bowler",153,951,73,16.11,239,6038,4.83],
  ["Brad Hogg","AUS","Spin Bowler",123,790,71,20.25,156,4188,4.51],
  ["Ian Harvey","AUS","All-Rounder",73,715,48,17.87,85,2577,4.71],
  ["Callum Ferguson","AUS","Middle-Order",30,663,71,41.44,0,null,null],
  ["Mitchell Starc","AUS","Fast Bowler",132,610,52,11.96,247,5919,5.27],
  ["Brad Hodge","AUS","Middle-Order",25,575,123,30.26,1,51,4.63],
  ["Pat Cummins","AUS","Fast Bowler",91,548,37,14.42,143,4133,5.26],
  ["Sean Abbott","AUS","Bowling AR",29,374,69,19.68,35,1271,5.73],
  ["Jason Gillespie","AUS","Fast Bowler",97,289,44,12.56,142,3611,4.21],
  ["Nathan Coulter-Nile","AUS","Fast Bowler",32,252,92,16.80,52,1555,5.56],
  ["Rodney Hogg","AUS","Fast Bowler",71,137,22,9.13,85,2418,3.94],
  ["Josh Hazlewood","AUS","Fast Bowler",99,137,23,13.70,148,4096,4.77],
  ["Glenn McGrath","AUS","Fast Bowler",250,115,11,3.83,381,8391,3.88],
  ["Kane Richardson","AUS","Fast Bowler",25,75,24,15.00,39,1240,5.67],
  ["Shaun Tait","AUS","Fast Bowler",35,25,11,12.50,62,1461,5.19],
  ["Joe Root","ENG","Batter",201,8089,166,50.24,32,1811,5.96],
  ["Eoin Morgan","ENG","Batter",248,7701,148,39.29,0,null,null],
  ["Jos Buttler","ENG","WK-Batter",204,5678,162,39.16,0,null,null],
  ["Alec Stewart","ENG","WK-Batter",170,4677,116,31.60,0,null,null],
  ["Kevin Pietersen","ENG","Batter",136,4440,130,40.73,7,370,5.55],
  ["Marcus Trescothick","ENG","Opening Batter",123,4335,137,37.37,4,219,5.66],
  ["Jonny Bairstow","ENG","WK-Batter",107,3868,141,42.98,0,null,null],
  ["Nick Knight","ENG","Opening Batter",100,3637,125,40.41,0,null,null],
  ["Ben Stokes","ENG","All-Rounder",114,3463,182,41.23,74,3137,6.05],
  ["Andrew Flintoff","ENG","All-Rounder",141,3394,123,32.01,169,4121,4.39],
  ["Jonathan Trott","ENG","Top-Order Batter",68,2819,137,51.25,2,166,5.44],
  ["Moeen Ali","ENG","All-Rounder",138,2355,128,24.28,111,5311,5.32],
  ["Sir Ian Botham","ENG","All-Rounder",116,2113,79,23.21,145,4139,3.96],
  ["Harry Brook","ENG","Batter",51,1805,202,38.40,1,7,8.40],
  ["Chris Woakes","ENG","All-Rounder",122,1524,95,23.81,173,5193,5.43],
  ["Chris Broad","ENG","Opening Batter",34,1361,106,40.02,0,6,6.00],
  ["Adil Rashid","ENG","Spin Bowler",165,972,69,16.20,244,7758,5.65],
  ["Sam Billings","ENG","WK-Batter",28,702,118,33.43,0,null,null],
  ["Liam Plunkett","ENG","Fast Bowler",89,646,56,20.84,135,4010,5.82],
  ["James Vince","ENG","Batter",25,616,102,28.00,1,38,5.43],
  ["Stuart Broad","ENG","Fast Bowler",121,529,45,12.30,178,5364,5.27],
  ["Samit Patel","ENG","All-Rounder",36,482,70,32.13,24,1091,5.51],
  ["Jack Russell","ENG","WK-Batter",40,423,50,17.62,0,null,null],
  ["Jamie Smith","ENG","WK-Batter",19,392,64,21.78,0,null,null],
  ["James Anderson","ENG","Fast Bowler",194,273,28,7.58,269,7861,4.92],
  ["Gus Atkinson","ENG","Fast Bowler",22,242,38,26.89,30,992,5.92],
  ["Liam Dawson","ENG","Spin All-Rounder",16,138,68,13.80,21,630,5.12],
  ["Steven Finn","ENG","Fast Bowler",69,136,35,8.00,102,2996,5.06],
  ["Steve Harmison","ENG","Fast Bowler",58,91,18,8.27,76,2481,5.13],
  ["Derek Underwood","ENG","Spin Bowler",26,53,17,5.88,32,734,3.44],
  ["Jacques Kallis","SA","All-Rounder",328,11579,139,44.36,273,8680,4.84],
  ["AB de Villiers","SA","Batter / WK",228,9577,176,53.50,7,202,6.31],
  ["Hashim Amla","SA","Opening Batter",181,8113,159,49.47,0,null,null],
  ["Quinton de Kock","SA","WK-Batter",162,7137,178,46.34,0,null,null],
  ["Graeme Smith","SA","Opening Batter",197,6989,141,37.98,18,951,5.56],
  ["Faf du Plessis","SA","Batter",143,5507,185,47.47,2,189,5.91],
  ["JP Duminy","SA","All-Rounder",199,5117,150,36.81,69,3143,5.37],
  ["Mark Boucher","SA","WK-Batter",295,4686,147,28.57,0,null,null],
  ["David Miller","SA","Middle-Order",179,4620,139,42.00,0,null,null],
  ["Shaun Pollock","SA","All-Rounder",303,3519,130,26.45,393,9631,3.67],
  ["Aiden Markram","SA","Batter / AR",86,2708,175,37.10,20,1227,5.88],
  ["Temba Bavuma","SA","Batter",56,2065,144,42.14,0,22,3.57],
  ["Neil McKenzie","SA","Batter",64,1688,131,37.51,0,27,3.52],
  ["Ashwell Prince","SA","Batter",52,1018,89,35.10,0,3,1.50],
  ["Andile Phehlukwayo","SA","All-Rounder",85,883,69,23.24,97,3041,5.75],
  ["Albie Morkel","SA","All-Rounder",58,782,97,23.70,50,1899,5.50],
  ["Marco Jansen","SA","Bowling AR",34,647,75,26.96,52,1757,6.39],
  ["Tristan Stubbs","SA","Middle-Order",18,605,136,40.33,4,114,5.70],
  ["Wayne Parnell","SA","Bowling AR",73,574,56,20.50,99,3010,5.60],
  ["Robin Peterson","SA","Spin All-Rounder",79,556,68,20.59,75,2680,4.90],
  ["Ryan McLaren","SA","All-Rounder",54,485,71,18.65,77,2102,5.24],
  ["Kagiso Rabada","SA","Fast Bowler",106,401,31,14.85,168,4613,5.08],
  ["Dale Steyn","SA","Fast Bowler",125,365,60,9.36,196,5087,4.88],
  ["Wiaan Mulder","SA","All-Rounder",30,338,64,18.78,26,994,6.32],
  ["Corbin Bosch","SA","All-Rounder",16,331,67,55.17,19,843,6.76],
  ["Morne Morkel","SA","Fast Bowler",117,268,32,9.24,188,4761,4.96],
  ["Makhaya Ntini","SA","Fast Bowler",173,199,42,8.65,266,6559,4.53],
  ["Allan Donald","SA","Fast Bowler",164,95,13,4.31,272,5926,4.15],
  ["Ross Taylor","NZ","Batter",236,8607,181,47.55,0,35,5.00],
  ["Stephen Fleming","NZ","Batter",280,8037,134,32.40,1,28,5.79],
  ["Martin Guptill","NZ","Opening Batter",198,7346,237,41.74,4,98,5.39],
  ["Kane Williamson","NZ","Top-Order Batter",175,7256,148,48.70,37,1310,5.36],
  ["Nathan Astle","NZ","All-Rounder",223,7090,145,34.92,99,3809,4.71],
  ["Brendon McCullum","NZ","WK-Batter",260,6083,166,30.41,0,null,null],
  ["Chris Cairns","NZ","All-Rounder",215,4950,115,29.46,201,6594,4.84],
  ["Martin Crowe","NZ","Batter",143,4704,107,38.55,29,954,4.41],
  ["Tom Latham","NZ","WK-Batter",174,4674,145,33.63,0,null,null],
  ["Daniel Vettori","NZ","Spin All-Rounder",295,2253,83,17.33,305,9674,4.12],
  ["Sir Richard Hadlee","NZ","Bowling AR",115,1751,79,21.61,158,3407,3.30],
  ["Mitchell Santner","NZ","Spin All-Rounder",134,1731,67,26.63,142,4917,4.75],
  ["Luke Ronchi","NZ","WK-Batter",85,1397,170,23.68,0,null,null],
  ["James Franklin","NZ","All-Rounder",110,1270,98,23.96,81,3354,5.22],
  ["Neil Broom","NZ","Batter",39,943,109,26.94,0,null,null],
  ["Tim Southee","NZ","Fast Bowler",161,740,55,12.13,221,7448,5.53],
  ["BJ Watling","NZ","WK-Batter",28,573,96,24.91,0,null,null],
  ["Trent Boult","NZ","Fast Bowler",114,216,21,9.00,211,5146,5.00],
  ["Ish Sodhi","NZ","Spin Bowler",54,210,35,9.55,64,2350,5.51],
  ["Blair Tickner","NZ","Fast Bowler",21,103,34,14.71,30,975,6.42],
  ["Jeetan Patel","NZ","Spin Bowler",43,95,34,13.57,49,1691,5.04],
  ["Inzamam-ul-Haq","PAK","Batter",378,11739,137,39.52,3,64,6.62],
  ["Shahid Afridi","PAK","All-Rounder",398,8064,124,23.57,395,13632,4.62],
  ["Younis Khan","PAK","Batter",265,7249,144,31.24,3,288,6.08],
  ["Saleem Malik","PAK","Batter / AR",283,7170,102,32.88,89,2959,5.06],
  ["Babar Azam","PAK","Top-Order Batter",148,6744,158,52.28,0,null,null],
  ["Mohammad Hafeez","PAK","All-Rounder",218,6614,140,32.90,139,5400,4.18],
  ["Misbah-ul-Haq","PAK","Middle-Order",162,5122,96,43.40,0,30,7.50],
  ["Fakhar Zaman","PAK","Opening Batter",96,4014,210,45.10,1,111,4.93],
  ["Wasim Akram","PAK","Fast Bowler",356,3717,86,16.52,502,11812,3.89],
  ["Imran Khan","PAK","All-Rounder",175,3709,102,33.41,182,4844,3.89],
  ["Umar Akmal","PAK","WK-Batter",121,3194,102,34.34,0,null,null],
  ["Mohammad Rizwan","PAK","WK-Batter",103,2979,131,40.80,0,null,null],
  ["Ahmed Shehzad","PAK","Opening Batter",81,2605,124,32.56,2,140,7.30],
  ["Imad Wasim","PAK","Spin All-Rounder",55,986,63,42.86,44,1957,4.88],
  ["Waqar Younis","PAK","Fast Bowler",262,969,37,10.30,416,9919,4.68],
  ["Umar Gul","PAK","Fast Bowler",130,457,39,9.72,179,5253,5.19],
  ["Faheem Ashraf","PAK","Bowling AR",48,455,73,14.68,35,1594,5.30],
  ["Saud Shakeel","PAK","Batter",19,408,68,27.20,1,37,4.72],
  ["Sohail Tanvir","PAK","Fast Bowler",62,399,59,13.75,71,2566,5.22],
  ["Shoaib Akhtar","PAK","Fast Bowler",163,394,43,8.95,247,6169,4.76],
  ["Shaheen Afridi","PAK","Fast Bowler",82,380,37,14.07,156,3794,5.54],
  ["Naseem Shah","PAK","Fast Bowler",38,227,51,18.92,65,1753,5.57],
  ["Haris Rauf","PAK","Fast Bowler",59,108,35,7.20,107,2750,5.78],
  ["Kumar Sangakkara","SL","WK-Batter",404,14234,169,41.99,0,null,null],
  ["Sanath Jayasuriya","SL","All-Rounder",445,13430,189,32.36,323,11871,4.78],
  ["Mahela Jayawardene","SL","Batter",448,12650,144,33.38,8,563,5.70],
  ["Tillakaratne Dilshan","SL","All-Rounder",330,10290,161,39.27,106,4778,4.88],
  ["Arjuna Ranatunga","SL","Batter",269,7456,131,35.84,79,3757,4.78],
  ["Upul Tharanga","SL","Opening Batter",235,6951,174,33.74,0,null,null],
  ["Angelo Mathews","SL","All-Rounder",226,5916,139,40.24,126,4110,4.63],
  ["Russel Arnold","SL","All-Rounder",180,3950,103,35.26,40,1739,4.83],
  ["Romesh Kaluwitharana","SL","WK-Batter",189,3711,102,22.22,0,null,null],
  ["Chaminda Vaas","SL","Fast Bowler",322,2025,50,13.68,400,11014,4.18],
  ["Dhananjaya de Silva","SL","All-Rounder",93,1924,93,25.65,48,2011,5.09],
  ["Nuwan Kulasekara","SL","Fast Bowler",184,1327,73,15.43,199,6751,4.90],
  ["Dimuth Karunaratne","SL","Opening Batter",50,1316,103,31.33,0,18,6.75],
  ["Muttiah Muralitharan","SL","Spin Bowler",350,674,33,6.80,534,12326,3.93],
  ["Asela Gunaratne","SL","All-Rounder",31,575,114,27.38,22,723,5.20],
  ["Lasith Malinga","SL","Fast Bowler",226,567,56,6.83,338,9760,5.35],
  ["Dunith Wellalage","SL","Spin All-Rounder",40,559,94,22.36,46,1628,5.52],
  ["Seekkuge Prasanna","SL","Spin All-Rounder",40,421,95,12.38,32,1767,5.45],
  ["Maheesh Theekshana","SL","Spin Bowler",62,353,38,16.81,82,2298,4.58],
  ["Suranga Lakmal","SL","Fast Bowler",86,244,26,9.38,109,3534,5.46],
  ["Rangana Herath","SL","Spin Bowler",71,140,17,9.33,74,2362,4.37],
  ["Jeffrey Vandersay","SL","Spin Bowler",32,132,25,11.00,42,1268,5.15],
  ["Nuwan Pradeep","SL","Fast Bowler",49,42,7,3.50,62,2130,6.01],
  ["Lahiru Kumara","SL","Fast Bowler",32,57,10,5.70,39,1445,6.30],
  ["Chris Gayle","WI","Opening Batter",301,10480,215,37.83,167,5926,4.78],
  ["Brian Lara","WI","Batter",299,10405,169,40.48,4,61,7.46],
  ["Shivnarine Chanderpaul","WI","Batter",268,8778,150,41.60,14,644,4.48],
  ["Desmond Haynes","WI","Opening Batter",238,8648,152,41.37,0,15,5.00],
  ["Sir Viv Richards","WI","Batter / AR",187,6721,189,47.00,118,4228,4.49],
  ["Shai Hope","WI","WK-Batter",158,6590,170,51.48,0,null,null],
  ["Carl Hooper","WI","All-Rounder",227,5761,113,35.34,193,6958,4.36],
  ["Gordon Greenidge","WI","Opening Batter",128,5134,133,45.03,1,45,4.50],
  ["Darren Bravo","WI","Batter",122,3109,124,30.18,0,null,null],
  ["Dwayne Bravo","WI","All-Rounder",164,2968,112,25.37,199,5874,5.41],
  ["Kieron Pollard","WI","All-Rounder",123,2706,119,26.02,55,2161,5.70],
  ["Denesh Ramdin","WI","WK-Batter",139,2200,169,25.00,0,null,null],
  ["Nicholas Pooran","WI","WK-Batter",61,1983,118,39.66,6,215,5.68],
  ["Clive Lloyd","WI","Batter",87,1977,102,39.54,8,210,3.51],
  ["Keacy Carty","WI","Batter",53,1896,170,41.22,0,13,6.50],
  ["Shimron Hetmyer","WI","Middle-Order",58,1612,139,32.90,0,null,null],
  ["Roston Chase","WI","All-Rounder",73,1313,94,25.25,46,2467,4.91],
  ["Andre Russell","WI","All-Rounder",56,1034,92,27.21,70,2229,5.84],
  ["Alzarri Joseph","WI","Fast Bowler",91,630,49,14.65,147,4179,5.57],
  ["Sunil Narine","WI","Spin Bowler",65,363,36,11.00,92,2435,4.12],
  ["Nikita Miller","WI","Spin Bowler",50,264,51,15.52,45,1698,4.73],
  ["Joel Garner","WI","Fast Bowler",98,239,37,9.19,146,2752,3.09],
  ["Michael Holding","WI","Fast Bowler",102,159,26,9.93,142,3034,3.32],
  ["Tamim Iqbal","BAN","Opening Batter",243,8357,158,36.65,0,13,13.00],
  ["Mushfiqur Rahim","BAN","WK-Batter",274,7795,144,36.43,0,null,null],
  ["Shakib Al Hasan","BAN","All-Rounder",247,7570,134,37.29,317,9360,4.47],
  ["Mahmudullah","BAN","All-Rounder",239,5689,128,36.47,82,3794,5.22],
  ["Mohammad Ashraful","BAN","Batter / AR",177,3468,109,22.23,18,662,4.85],
  ["Imrul Kayes","BAN","Opening Batter",78,2434,144,32.02,0,null,null],
  ["Mashrafe Mortaza","BAN","Fast Bowler",220,1787,51,13.85,270,8893,4.88],
  ["Towhid Hridoy","BAN","Middle-Order",58,1767,100,36.81,0,11,3.67],
  ["Abdur Razzak","BAN","Spin Bowler",153,779,53,13.43,207,6065,4.56],
  ["Mustafizur Rahman","BAN","Fast Bowler",126,190,20,7.04,194,5152,5.15],
  ["Rubel Hossain","BAN","Fast Bowler",104,144,17,5.33,129,4428,5.67],
  ["Rishad Hossain","BAN","Spin Bowler",22,226,48,22.60,29,984,5.67],
  ["Mohammad Nabi","AFG","All-Rounder",181,3801,136,27.35,181,5903,4.31],
  ["Mohammad Shahzad","AFG","WK-Batter",84,2727,131,33.66,0,null,null],
  ["Rashid Khan","AFG","Spin Bowler",126,1477,60,18.70,237,4481,4.25],
  ["Sikandar Raza","ZIM","All-Rounder",162,4824,141,37.40,101,4445,4.88],
  ["Wesley Madhevere","ZIM","All-Rounder",45,1034,72,24.62,15,697,5.20],
  ["Tendai Chatara","ZIM","Fast Bowler",87,223,24,7.43,115,3756,5.02],
  ["Richard Ngarava","ZIM","Fast Bowler",57,171,35,9.50,74,2517,5.37],
  ["Blessing Muzarabani","ZIM","Fast Bowler",65,134,17,5.83,79,2647,5.10],
  ["William Porterfield","IRE","Opening Batter",148,4343,139,30.58,0,null,null],
  ["Kevin O'Brien","IRE","All-Rounder",153,3619,142,29.42,114,3731,5.20],
  ["Harry Tector","IRE","Batter",58,2058,140,42.88,4,284,5.57],
  ["Kyle Coetzer","SCO","Opening Batter",89,3192,156,38.92,2,102,5.32],
  ["Scott Edwards","NED","WK-Batter",78,2467,86,38.55,0,null,null],
  ["Max O'Dowd","NED","Opening Batter",76,2466,158,34.73,0,50,5.26],
  ["Bas de Leede","NED","All-Rounder",64,1608,123,29.24,54,2356,5.67],
  ["Roelof van der Merwe","NED","Spin All-Rounder",46,568,57,19.59,56,1648,4.61],
  ["Aqib Ilyas","OMA","Batter / AR",32,1234,109,42.55,21,813,4.82]
];

const PLAYERS_DB = PLAYERS_RAW.map(([name, country, role, matches, runs, hs, avg, wickets, bowlRuns, econ]) => ({
  name, country, flag: FLAGS[country] || "🏏", role, matches, runs, hs, avg, wickets, bowlRuns, econ
}));

const STATS_META = [
  { key: "matches", label: "Matches", mode: "high", bench: 250 },
  { key: "runs", label: "Total Runs", mode: "high", bench: 7000 },
  { key: "hs", label: "Highest Score", mode: "high", bench: 150 },
  { key: "avg", label: "Batting Avg", mode: "high", bench: 40 },
  { key: "wickets", label: "Wickets", mode: "high", bench: 200 },
  { key: "bowlRuns", label: "Bowling Runs", mode: "low", bench: 4000 },
  { key: "econ", label: "Economy", mode: "low", bench: 4.6 }
];

const rooms = new Map();

function genRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return rooms.has(code) ? genRoomCode() : code;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function dealHands(room) {
  const pool = shuffle(PLAYERS_DB);
  let cursor = 0;
  room.players.forEach(p => {
    p.hand = pool.slice(cursor, cursor + room.cardsPerPlayer);
    cursor += room.cardsPerPlayer;
    p.points = 0;
    p.activeCardIdx = 0;
    p.lockedCardIdx = null;
    p.lockedStat = null;
    p.readyNext = false;
  });
  room.round = 0;
  room.challenges = [];
  room.roundPoints = [];
}

function getBotCardAndStat(hand) {
  const options = [];
  hand.forEach((card, cardIdx) => {
    STATS_META.filter(st => card[st.key] !== null).forEach(st => {
      const val = card[st.key];
      const score = st.mode === "high" ? (val / st.bench) : (st.bench / Math.max(val, 0.1));
      options.push({ cardIdx, statKey: st.key, score });
    });
  });
  options.sort((a, b) => b.score - a.score);
  const topPool = options.slice(0, Math.min(3, options.length));
  return topPool[Math.floor(Math.random() * topPool.length)];
}

function evaluateRound(room) {
  const players = room.players;
  const roundPoints = Array(players.length).fill(0);
  const challenges = [];

  players.forEach((challenger, challengerIdx) => {
    const statKey = challenger.lockedStat;
    const meta = STATS_META.find(s => s.key === statKey);
    const valid = players
      .map((p, idx) => ({ idx, val: p.hand[p.lockedCardIdx][statKey] }))
      .filter(x => x.val !== null && x.val !== undefined);

    let winners = [];
    let bestVal = null;

    if (valid.length > 0) {
      bestVal = meta.mode === "high"
        ? Math.max(...valid.map(x => x.val))
        : Math.min(...valid.map(x => x.val));
      winners = valid.filter(x => x.val === bestVal).map(x => x.idx);
    }

    if (winners.length === 1) {
      const wIdx = winners[0];
      roundPoints[wIdx] += 1;
      players[wIdx].points += 1;
    }

    challenges.push({
      challengerIdx,
      statKey,
      label: meta.label,
      mode: meta.mode,
      bestVal,
      winners
    });
  });

  room.roundPoints = roundPoints;
  room.challenges = challenges;
  room.phase = 'revealed';
  players.forEach(p => { p.readyNext = p.isBot; });
}

function broadcastRoom(room) {
  room.players.forEach((viewer, viewerIdx) => {
    if (viewer.isBot || !viewer.socketId) return;

    const payload = {
      code: room.code,
      phase: room.phase,
      maxPlayers: room.maxPlayers,
      cardsPerPlayer: room.cardsPerPlayer,
      round: room.round,
      totalRounds: room.cardsPerPlayer,
      hostId: room.hostSocketId,
      myIndex: viewerIdx,
      isHost: viewer.socketId === room.hostSocketId,
      myHand: viewer.hand,
      myActiveCardIdx: viewer.activeCardIdx,
      myLocked: viewer.lockedStat !== null,
      myReadyNext: viewer.readyNext,
      players: room.players.map((p, idx) => ({
        name: p.name,
        isBot: p.isBot,
        points: p.points,
        cardsLeft: p.hand.length,
        locked: p.lockedStat !== null,
        readyNext: p.readyNext,
        revealedCard: room.phase === 'revealed' ? p.hand[p.lockedCardIdx] : null,
        pickedStat: room.phase === 'revealed' ? p.lockedStat : null,
        roundGain: room.phase === 'revealed' ? (room.roundPoints[idx] || 0) : 0
      })),
      challenges: room.phase === 'revealed' ? room.challenges : []
    };

    io.to(viewer.socketId).emit('roomState', payload);
  });
}

function checkAllLocked(room) {
  const humans = room.players.filter(p => !p.isBot);
  if (humans.length > 0 && humans.every(p => p.lockedStat !== null)) {
    room.players.forEach(p => {
      if (p.isBot) {
        const pick = getBotCardAndStat(p.hand);
        p.lockedCardIdx = pick.cardIdx;
        p.lockedStat = pick.statKey;
      }
    });
    evaluateRound(room);
  }
}

io.on('connection', (socket) => {
  socket.on('createRoom', ({ name, maxPlayers, cardsPerPlayer }) => {
    const cleanName = (name || 'Player 1').trim().slice(0, 18) || 'Player 1';
    const mp = [1, 2, 3, 4].includes(Number(maxPlayers)) ? Number(maxPlayers) : 2;
    const cpp = [5, 10, 15, 25, 50].includes(Number(cardsPerPlayer)) ? Number(cardsPerPlayer) : 5;

    const code = genRoomCode();
    const room = {
      code,
      maxPlayers: mp === 1 ? 2 : mp,
      requestedMode: mp,
      cardsPerPlayer: cpp,
      hostSocketId: socket.id,
      phase: 'lobby',
      round: 0,
      players: [{
        socketId: socket.id,
        name: cleanName,
        isBot: false,
        points: 0,
        hand: [],
        activeCardIdx: 0,
        lockedCardIdx: null,
        lockedStat: null,
        readyNext: false
      }],
      challenges: [],
      roundPoints: []
    };

    rooms.set(code, room);
    socket.join(code);
    socket.data.roomCode = code;

    // 1 Player mode -> immediately add Bot 1 and start
    if (mp === 1) {
      room.players.push({
        socketId: null, name: 'Bot 1', isBot: true, points: 0,
        hand: [], activeCardIdx: 0, lockedCardIdx: null, lockedStat: null, readyNext: false
      });
      dealHands(room);
      room.phase = 'picking';
    }

    broadcastRoom(room);
  });

  socket.on('joinRoom', ({ name, roomCode }) => {
    const code = (roomCode || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return socket.emit('errorMsg', 'Room not found! Check the Room Code.');
    if (room.phase !== 'lobby') return socket.emit('errorMsg', 'Match already started in this room.');
    if (room.players.length >= room.maxPlayers) return socket.emit('errorMsg', 'Room is already full!');

    let cleanName = (name || 'Player').trim().slice(0, 18) || 'Player';
    if (room.players.some(p => p.name.toLowerCase() === cleanName.toLowerCase())) {
      cleanName = `${cleanName} #${room.players.length + 1}`;
    }

    room.players.push({
      socketId: socket.id,
      name: cleanName,
      isBot: false,
      points: 0,
      hand: [],
      activeCardIdx: 0,
      lockedCardIdx: null,
      lockedStat: null,
      readyNext: false
    });

    socket.join(code);
    socket.data.roomCode = code;

    // Auto-start when room reaches target player count
    if (room.players.length === room.maxPlayers) {
      dealHands(room);
      room.phase = 'picking';
    }

    broadcastRoom(room);
  });

  socket.on('startWithBots', () => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || room.phase !== 'lobby' || room.hostSocketId !== socket.id) return;

    let botNum = 1;
    while (room.players.length < room.maxPlayers) {
      room.players.push({
        socketId: null, name: `Bot ${botNum++}`, isBot: true, points: 0,
        hand: [], activeCardIdx: 0, lockedCardIdx: null, lockedStat: null, readyNext: false
      });
    }
    dealHands(room);
    room.phase = 'picking';
    broadcastRoom(room);
  });

  socket.on('swapCard', ({ handIdx }) => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || room.phase !== 'picking') return;
    const player = room.players.find(p => p.socketId === socket.id);
    if (!player || player.lockedStat !== null) return;
    if (handIdx >= 0 && handIdx < player.hand.length) {
      player.activeCardIdx = handIdx;
      broadcastRoom(room);
    }
  });

  socket.on('lockPick', ({ handIdx, statKey }) => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || room.phase !== 'picking') return;
    const player = room.players.find(p => p.socketId === socket.id);
    if (!player || player.lockedStat !== null) return;
    if (handIdx < 0 || handIdx >= player.hand.length) return;

    const meta = STATS_META.find(s => s.key === statKey);
    if (!meta) return;
    const val = player.hand[handIdx][statKey];
    if (val === null || val === undefined) return;

    player.activeCardIdx = handIdx;
    player.lockedCardIdx = handIdx;
    player.lockedStat = statKey;

    checkAllLocked(room);
    broadcastRoom(room);
  });

  socket.on('readyNextRound', () => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || room.phase !== 'revealed') return;
    const player = room.players.find(p => p.socketId === socket.id);
    if (!player) return;

    player.readyNext = true;

    const humans = room.players.filter(p => !p.isBot);
    if (humans.every(p => p.readyNext)) {
      room.players.forEach(p => {
        p.hand.splice(p.lockedCardIdx, 1);
        p.activeCardIdx = 0;
        p.lockedCardIdx = null;
        p.lockedStat = null;
        p.readyNext = false;
      });

      if (room.round + 1 >= room.cardsPerPlayer) {
        room.phase = 'finished';
      } else {
        room.round += 1;
        room.phase = 'picking';
        room.challenges = [];
        room.roundPoints = [];
      }
    }

    broadcastRoom(room);
  });

  socket.on('rematch', () => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || room.phase !== 'finished' || room.hostSocketId !== socket.id) return;
    dealHands(room);
    room.phase = 'picking';
    broadcastRoom(room);
  });

  socket.on('disconnect', () => {
    const code = socket.data.roomCode;
    const room = rooms.get(code);
    if (!room) return;

    const idx = room.players.findIndex(p => p.socketId === socket.id);
    if (idx === -1) return;

    if (room.phase === 'lobby') {
      room.players.splice(idx, 1);
      if (room.players.length === 0) {
        rooms.delete(code);
        return;
      }
      if (room.hostSocketId === socket.id) {
        room.hostSocketId = room.players[0].socketId;
      }
      broadcastRoom(room);
    } else {
      // Mid-game disconnect -> convert slot to AI Bot so match continues smoothly
      const p = room.players[idx];
      p.isBot = true;
      p.socketId = null;
      p.name = `${p.name} (Bot)`;
      p.readyNext = true;

      const remainingHumans = room.players.filter(pl => !pl.isBot);
      if (remainingHumans.length === 0) {
        rooms.delete(code);
        return;
      }
      if (room.hostSocketId === socket.id) {
        room.hostSocketId = remainingHumans[0].socketId;
      }
      if (room.phase === 'picking') checkAllLocked(room);
      if (room.phase === 'revealed' && remainingHumans.every(pl => pl.readyNext)) {
        room.players.forEach(pl => {
          pl.hand.splice(pl.lockedCardIdx, 1);
          pl.activeCardIdx = 0;
          pl.lockedCardIdx = null;
          pl.lockedStat = null;
          pl.readyNext = false;
        });
        if (room.round + 1 >= room.cardsPerPlayer) room.phase = 'finished';
        else { room.round += 1; room.phase = 'picking'; room.challenges = []; room.roundPoints = []; }
      }
      broadcastRoom(room);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🏏 Cricket Trump Cards server running at http://localhost:${PORT}`);
});