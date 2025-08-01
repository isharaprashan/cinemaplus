-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 25, 2025 at 08:02 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `cinema_plus`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `name`, `email`, `password`) VALUES
(1, 'admin', 'admin@gmail.com', '$2b$10$EtqRcxCA5j8JIQwJqHGiqu3Ho99vSq3txfCcKUKjdnaUypnFHxLru');

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `movie_id` int(11) DEFAULT NULL,
  `movie_name` varchar(255) DEFAULT NULL,
  `booking_date` date DEFAULT NULL,
  `booking_time` varchar(50) DEFAULT NULL,
  `seats` text DEFAULT NULL,
  `ticket_normal` int(11) DEFAULT NULL,
  `ticket_vip` int(11) DEFAULT NULL,
  `ticket_box` int(11) DEFAULT NULL,
  `total_price` decimal(10,2) DEFAULT NULL,
  `payment_status` varchar(50) DEFAULT NULL,
  `order_id` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `user_id`, `movie_id`, `movie_name`, `booking_date`, `booking_time`, `seats`, `ticket_normal`, `ticket_vip`, `ticket_box`, `total_price`, `payment_status`, `order_id`) VALUES
(23, 6, 14, 'Mission: Impossible – The Final Reckoning', '2025-06-26', '09:30:00', 'N4-7', 1, 0, 0, 300.00, 'Paid', 'ORDER_1749305217644'),
(25, 6, 15, 'දේවි කුසුමාසන', '2025-06-16', '13:45:00', 'N4-8', 1, 0, 0, 100.00, 'Paid', 'ORDER_1749307758011'),
(32, 5, 14, 'Mission: Impossible – The Final Reckoning', '2025-06-19', '09:30:00', 'V2-4', 0, 1, 0, 430.00, 'Paid', 'ORDER_1749966834546'),
(34, 5, 11, 'Final Destination - Bloodlines ', '2025-06-18', '08:30:00', 'N3-7,N3-6', 2, 0, 0, 500.00, 'Paid', 'ORDER_1750099256477'),
(36, 11, 11, 'Final Destination - Bloodlines ', '2025-06-18', '08:30:00', 'N2-5,N2-6', 2, 0, 0, 500.00, 'Paid', 'ORDER_1750238316086'),
(38, 14, 16, 'Karate Kid: Legends', '2025-07-03', '09:00:00', 'N4-6', 1, 0, 0, 400.00, 'Paid', 'ORDER_1751296657849');

-- --------------------------------------------------------

--
-- Table structure for table `cancellations`
--

CREATE TABLE `cancellations` (
  `id` int(11) NOT NULL,
  `order_id` varchar(50) NOT NULL,
  `requested_at` datetime NOT NULL,
  `user_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `movies`
--

CREATE TABLE `movies` (
  `id` int(11) NOT NULL,
  `movie_name` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `release_date` date DEFAULT NULL,
  `show_time1` time DEFAULT NULL,
  `show_time2` time DEFAULT NULL,
  `ticket_normal` decimal(10,2) DEFAULT NULL,
  `ticket_vip` decimal(10,2) DEFAULT NULL,
  `ticket_box` decimal(10,2) DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `movies`
--

INSERT INTO `movies` (`id`, `movie_name`, `description`, `category`, `release_date`, `show_time1`, `show_time2`, `ticket_normal`, `ticket_vip`, `ticket_box`, `image_path`) VALUES
(10, 'වාලම්පුරි', 'In this tale of deception and misadventure, a group of five village con men, each with unique skills, form a traveling performance troupe to camouflage their illicit actives. When approached by Swami, a con artist posing as a Hindu priest, they agree to pose as fake businessmen in a scheme to buy two Walampooris.', 'drama', '2025-05-30', '19:00:00', '13:30:00', 250.00, 550.00, 1199.97, '/uploads/1746619559174.jpg'),
(11, 'Final Destination - Bloodlines ', 'A teenage girl has recurring nightmares of a tower collapse in the 1960s. She discovers that these nightmares are a premonition she inherited from her grandmother. The grandmother predicted the collapse of the building and saved a group of people from death. Decades later, the granddaughter begins to have visions of her family members dying. She realizes that there is a sequence and must fight to prevent Death from reclaiming her family\'s bloodline.—Horror Brains\r\n', 'Horror', '2025-05-01', '08:30:00', '18:00:00', 250.00, 450.00, 1200.00, '/uploads/1746903555161.jpg'),
(12, 'Retro', 'Retro is a 2025 Indian Tamil-language romantic action film written and directed by Karthik Subbaraj. Produced by Stone Bench Creations and 2D Entertainment, the film stars Suriya and Pooja Hegde in the lead roles.', 'Drama', '2025-05-03', '09:30:00', '20:00:00', 200.00, 500.00, 1000.00, '/uploads/1747545402095.jpg'),
(14, 'Mission: Impossible – The Final Reckoning', 'Mission: Impossible – The Final Reckoning is a 2025 American action spy film directed by Christopher McQuarrie from a screenplay he co-wrote with Erik Jendresen. The direct sequel to Mission: Impossible – Dead Reckoning Part One (2023), it is the eighth installment in the Mission: Impossible film series.[6][7][8] It stars Tom Cruise as Ethan Hunt, alongside an ensemble cast including Hayley Atwell, Ving Rhames, Simon Pegg, Henry Czerny, and Angela Bassett.[9][10] In the film, Hunt and his Impossible Mission Force team work to prevent the Entity, a rogue AI, from unleashing global destruction against humanity.', 'Action/Thriller', '2025-06-10', '09:30:00', '20:00:00', 300.00, 430.00, 880.00, '/uploads/1748805018453.jfif'),
(15, 'දේවි කුසුමාසන', 'AI Overview\r\nLearn more\r\n\"Devi Kusumasana\" is a Sinhala historical movie set in 16th-century Sri Lanka, telling the story of Kusumasana Devi, who is also known as Dona Catherina of Kandy, and her relationship with Konnapu Bandara according to Scope Cinemas. The film explores the themes of love, sacrifice, and the beauty of life, all against the backdrop of Sri Lankan history. The movie, directed by Jayantha Chandrasiri, is being screened in theaters and has a premiere screening at KCC Multiplex. ', 'Drama/Historical', '2025-06-06', '09:00:00', '13:45:00', 100.00, 300.00, 750.00, '/uploads/1748805239030.jpg'),
(16, 'Karate Kid: Legends', 'After moving to New York City with his mother, kung fu prodigy Li Fong struggles to let go of the past as he tries to fit in with his new classmates. When a new friend needs his help, Li enters a karate competition -- but his skills alone aren\'t enough. With help from Mr. Han and Daniel LaRusso, he soon learns to merge two styles into one for the ultimate martial arts showdown.', 'Action/Family', '2025-06-10', '18:30:00', '09:00:00', 400.00, 780.00, 1000.00, '/uploads/1749320227755.jfif'),
(24, 'How to Train Your Dragon (2025)', 'On the rugged isle of Berk, a Viking boy named Hiccup defies centuries of tradition by befriending a dragon named Toothless. However, when an ancient threat emerges that endangers both species, Hiccup\'s friendship with Toothless becomes the key to forging a new future. Together, they must navigate the delicate path toward peace, soaring beyond the boundaries of their worlds and redefining what it means to be a hero and a leader.', 'Action/Thriller', '2025-06-29', '20:50:00', '11:00:00', 200.00, 500.00, 1000.00, '/uploads/1751296881546.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `comment` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `reviews`
--

INSERT INTO `reviews` (`id`, `name`, `comment`, `created_at`) VALUES
(4, 'Kamal Perera', 'Great website! 🎬 Easy to use and quick booking. Loved the seat selection feature! 👍', '2025-06-14 14:24:20'),
(5, 'Nayana wejesinghe', 'Smooth booking experience! 🚀 No glitches, and got my tickets instantly. More payment options would be nice though. 💳', '2025-06-14 14:25:07'),
(6, 'Danushka Gunathilaka', 'Awesome design! 🎥 But sometimes showtimes take too long to load. Please fix! Otherwise, great service. 😊', '2025-06-14 14:25:41'),
(8, 'ishara', 'good', '2025-06-18 09:14:28'),
(10, 'Lahiru Prabath', 'Best movie booking site ever!', '2025-06-30 15:19:08');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `password`) VALUES
(5, 'kamal', 'perera', 'kamal@gmail.com', '$2b$10$y6xQJ/m6qtp6gS7DIebaoubqluLwA30MyCf36hP0j/4KAc5NDLV26'),
(7, 'sunil', 'perera', 'sunil@gmail.com', '$2b$10$g92dc63UkwPkhE4f7AwJSOGvB0nk10kHGRaYZONLHv5ROVxInCFxS'),
(8, 'nimantha', 'sadun', 'nimantha@gmail.com', '$2b$10$iibUNXBSWWFzpZckmRLjmekEQHjf5EmJzx3U0F9X2mgp3wma22ZeW'),
(10, 'ishara', 'prashan', 'ishara@gmail.com', '$2b$10$VU4C69wsOOcOxe2xOA1Mye1eShUfMFj.b8kT/hp5iVaQNVFQyWv8C'),
(11, 'sunil', 'perera', 'abc@gmail.com', '$2b$10$ooxMzlcGpDq4rEWiF5/WXOP9WI3MiPXXPDBayu3Fo5teZvJmctfJW'),
(14, 'Lahiru', 'Prabath', 'lahiru@gmail.com', '$2b$10$K1eI2FB/34udqoV/KbXt8.aqjb9UeWTisoxeR5PV3Lbp79dptS9Ui');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cancellations`
--
ALTER TABLE `cancellations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `movies`
--
ALTER TABLE `movies`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `created_at` (`created_at`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `cancellations`
--
ALTER TABLE `cancellations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `movies`
--
ALTER TABLE `movies`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
