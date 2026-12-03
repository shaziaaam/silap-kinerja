-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: 127.0.0.1    Database: silap_kinerja
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `failed_jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(191) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `instrument_parameters`
--

DROP TABLE IF EXISTS `instrument_parameters`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `instrument_parameters` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `instrument_id` bigint(20) unsigned NOT NULL,
  `kode` varchar(191) NOT NULL,
  `label` varchar(191) NOT NULL,
  `satuan` varchar(191) DEFAULT NULL,
  `tipe_input` enum('number','select','text','multicheck','integer') NOT NULL DEFAULT 'number',
  `batas_min` decimal(10,2) DEFAULT NULL,
  `batas_max` decimal(10,2) DEFAULT NULL,
  `sumber` enum('aws','manual','keduanya') NOT NULL DEFAULT 'keduanya',
  `jadwal_baca` text DEFAULT NULL,
  `urutan` int(11) NOT NULL DEFAULT 0,
  `faktor_konversi` decimal(10,4) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `kartu` int(11) NOT NULL DEFAULT 8,
  `sifat` enum('input','sebelum','dihitung_app','dihitung_nasional') NOT NULL DEFAULT 'input',
  `kode_aws` varchar(191) DEFAULT NULL,
  `koefisien` decimal(10,4) DEFAULT NULL,
  `opsional` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `instrument_parameters_instrument_id_foreign` (`instrument_id`),
  CONSTRAINT `instrument_parameters_instrument_id_foreign` FOREIGN KEY (`instrument_id`) REFERENCES `instruments` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=101 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `instrument_parameters`
--

LOCK TABLES `instrument_parameters` WRITE;
/*!40000 ALTER TABLE `instrument_parameters` DISABLE KEYS */;
INSERT INTO `instrument_parameters` VALUES (1,1,'suhu_bola_kering','TBK (Suhu Bola Kering 1,2 m)','°C','number',5.00,40.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',10,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',1,'input','TA_meas',NULL,1),(2,1,'suhu_bola_basah','TBB (Suhu Bola Basah 1,2 m)','°C','number',5.00,35.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',20,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',1,'input',NULL,NULL,1),(3,1,'rh_sangkar','RH (Kelembapan Relatif Sangkar)','%','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',30,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',1,'dihitung_app','RH_meas',NULL,1),(4,9,'counter_angin_sebelum','Counter Sebelum (0,5 m)','km','number',0.00,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',40,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',2,'sebelum',NULL,NULL,1),(5,9,'counter_angin_dibaca','Counter Dibaca (0,5 m)','km','number',0.00,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',50,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',2,'input',NULL,NULL,1),(6,9,'counter_angin_rata','Counter Rata (0,5 m)','km/jam','number',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',60,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',2,'dihitung_nasional',NULL,NULL,1),(7,9,'kecepatan_angin_10m','Kecepatan saat Pengamatan (10 m)','m/s','number',0.00,50.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',70,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',2,'input','WS_meas',NULL,1),(8,3,'tinggi_air_sebelum','Tinggi Air Sebelum','mm','number',10.00,46.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',80,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',3,'sebelum',NULL,NULL,1),(9,3,'tinggi_air_dibaca','Tinggi Air Dibaca','mm','number',10.00,46.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',90,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',3,'input',NULL,NULL,1),(10,3,'selisih_tinggi_air','Selisih Tinggi Air (Sebelum - Dibaca)','mm','number',-400.00,50.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',100,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',3,'dihitung_app',NULL,NULL,1),(11,3,'suhu_air_maks','T Air Maks','°C','number',10.00,46.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',110,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',3,'input',NULL,NULL,1),(12,3,'suhu_air_min','T Air Min','°C','number',5.00,45.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',120,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',3,'input',NULL,NULL,1),(13,3,'suhu_air_rata','T Rata Air','°C','number',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',130,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',3,'dihitung_app',NULL,NULL,1),(14,3,'ch_diukur_openpan','CH Diukur (Penakar Hujan)','mm','number',0.00,400.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',140,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',3,'input',NULL,NULL,1),(15,3,'penguapan_openpan','Penguapan Open Pan (Selisih + CH)','mm','number',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',150,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',3,'dihitung_app',NULL,NULL,1),(16,4,'assman_tbk_5cm','Assman 5 cm - TBK','°C','number',5.00,40.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',200,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(17,4,'assman_tbb_5cm','Assman 5 cm - TBB','°C','number',5.00,35.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',201,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(18,4,'assman_rh_5cm','Assman 5 cm - RH','%','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',202,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'dihitung_app',NULL,NULL,1),(19,4,'assman_tbk_10cm','Assman 10 cm - TBK','°C','number',5.00,40.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',203,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(20,4,'assman_tbb_10cm','Assman 10 cm - TBB','°C','number',5.00,35.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',204,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(21,4,'assman_rh_10cm','Assman 10 cm - RH','%','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',205,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'dihitung_app',NULL,NULL,1),(22,4,'assman_tbk_20cm','Assman 20 cm - TBK','°C','number',5.00,40.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',206,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(23,4,'assman_tbb_20cm','Assman 20 cm - TBB','°C','number',5.00,35.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',207,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(24,4,'assman_rh_20cm','Assman 20 cm - RH','%','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',208,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'dihitung_app',NULL,NULL,1),(25,4,'assman_tbk_50cm','Assman 50 cm - TBK','°C','number',5.00,40.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',209,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(26,4,'assman_tbb_50cm','Assman 50 cm - TBB','°C','number',5.00,35.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',210,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(27,4,'assman_rh_50cm','Assman 50 cm - RH','%','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',211,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'dihitung_app',NULL,NULL,1),(28,4,'assman_tbk_100cm','Assman 100 cm - TBK','°C','number',5.00,40.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',212,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(29,4,'assman_tbb_100cm','Assman 100 cm - TBB','°C','number',5.00,35.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',213,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(30,4,'assman_rh_100cm','Assman 100 cm - RH','%','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',214,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'dihitung_app',NULL,NULL,1),(31,4,'assman_tbk_150cm','Assman 150 cm - TBK','°C','number',5.00,40.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',215,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(32,4,'assman_tbb_150cm','Assman 150 cm - TBB','°C','number',5.00,35.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',216,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(33,4,'assman_rh_150cm','Assman 150 cm - RH','%','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',217,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'dihitung_app',NULL,NULL,1),(34,4,'assman_tbk_200cm','Assman 200 cm - TBK','°C','number',5.00,40.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',218,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(35,4,'assman_tbb_200cm','Assman 200 cm - TBB','°C','number',5.00,35.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',219,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'input',NULL,NULL,1),(36,4,'assman_rh_200cm','Assman 200 cm - RH','%','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',220,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',11,'dihitung_app',NULL,NULL,1),(37,17,'piche_sebelum','Pembacaan Piche Sebelum','cm³','number',0.00,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',250,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',12,'sebelum',NULL,NULL,1),(38,17,'piche_sekarang','Pembacaan Piche Sekarang','cm³','number',0.00,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',252,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',12,'input',NULL,NULL,1),(39,17,'penguapan_piche','Penguapan Piche (Sekarang - Sebelum)','cm³','number',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',254,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',12,'dihitung_app',NULL,NULL,1),(40,6,'keadaan_tanah','Keadaan Tanah',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',260,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',13,'input',NULL,NULL,1),(41,6,'keadaan_hujan','Keadaan Hujan',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',262,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',13,'input',NULL,NULL,1),(42,6,'keterangan_agm1b','Keterangan AGM 1-B',NULL,'text',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',264,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',13,'input',NULL,NULL,1),(43,7,'suhu_tanah_rumput_0cm','Suhu Tanah Berumput (0 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',270,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',14,'input',NULL,NULL,1),(44,7,'suhu_tanah_gundul_0cm','Suhu Tanah Gundul (0 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',271,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',14,'input',NULL,NULL,1),(45,7,'suhu_tanah_rumput_2cm','Suhu Tanah Berumput (2 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',272,NULL,0,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(46,7,'suhu_tanah_gundul_2cm','Suhu Tanah Gundul (2 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',273,NULL,0,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(47,7,'suhu_tanah_rumput_5cm','Suhu Tanah Berumput (5 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',274,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(48,7,'suhu_tanah_gundul_5cm','Suhu Tanah Gundul (5 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',275,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(49,7,'suhu_tanah_rumput_10cm','Suhu Tanah Berumput (10 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',276,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(50,7,'suhu_tanah_gundul_10cm','Suhu Tanah Gundul (10 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',277,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(51,7,'suhu_tanah_rumput_20cm','Suhu Tanah Berumput (20 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',278,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(52,7,'suhu_tanah_gundul_20cm','Suhu Tanah Gundul (20 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',279,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(53,7,'suhu_tanah_rumput_50cm','Suhu Tanah Berumput (50 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',280,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(54,7,'suhu_tanah_gundul_50cm','Suhu Tanah Gundul (50 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',281,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(55,7,'suhu_tanah_rumput_100cm','Suhu Tanah Berumput (100 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',282,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(56,7,'suhu_tanah_gundul_100cm','Suhu Tanah Gundul (100 cm)','°C','number',0.00,65.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',283,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:45',14,'input',NULL,NULL,1),(57,14,'jumlah_awan_okta','Jumlah Awan (Okta)','okta','integer',0.00,8.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',169,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',8,'input',NULL,NULL,1),(58,14,'jarak_pandang_km','Penglihatan Mendatar (Jarak Pandang)','km','number',0.00,100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',170,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',8,'input',NULL,NULL,1),(59,8,'arah_angin_derajat','Arah Angin','°','number',0.00,360.00,'keduanya','[\"JAM_PENUH\"]',320,NULL,1,'2026-10-20 05:24:49','2026-10-20 05:24:49',8,'input','WD_meas',NULL,0),(60,8,'kecepatan_angin_jam','Kecepatan Angin (m/s & knot)','m/s','number',0.00,75.00,'keduanya','[\"JAM_PENUH\"]',330,NULL,1,'2026-10-20 05:24:49','2026-10-20 05:24:49',8,'input','WS_meas',NULL,0),(61,14,'curah_hujan_ombrometer','Curah Hujan (Ombrometer)','mm','number',0.00,300.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',171,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',8,'input','rainHourly',NULL,1),(62,11,'lama_penyinaran_jam','Lama Penyinaran (per jam)','jam','number',0.00,1.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',161,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',5,'input',NULL,NULL,1),(63,8,'gunn_bellani_kemarin','Gunn-Bellani (Pembacaan Kemarin)','skala','number',0.00,NULL,'keduanya','[\"HARIAN_0700\"]',358,NULL,1,'2026-10-20 05:24:49','2026-10-20 05:24:49',8,'sebelum',NULL,NULL,0),(64,8,'gunn_bellani_skala','Gunn-Bellani (Pembacaan Skala Buret)','skala','number',0.00,NULL,'keduanya','[\"HARIAN_0700\"]',360,NULL,1,'2026-10-20 05:24:49','2026-10-20 05:24:49',8,'input','SR_Max',20.8000,0),(65,10,'gunn_bellani_intensitas','Radiasi Matahari (Gunn-Bellani)','kal/cm²','number',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',158,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',4,'dihitung_app',NULL,20.8000,1),(66,14,'tekanan_udara_barograf','Microbarograf (Tekanan Pias)','mbar','number',900.00,1100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',172,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',8,'input','PA_QFE',NULL,1),(67,14,'suhu_udara_termograf','Termograf (Suhu Udara Pias)','°C','number',0.00,50.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',173,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',8,'input','TA_meas',NULL,1),(68,14,'suhu_udara_maks','Suhu Udara Maksimum (AWS)','°C','number',NULL,NULL,'aws','[\"JAM_PENUH\",\"AGM1B\"]',174,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',8,'input','TA_Max',NULL,1),(69,14,'suhu_udara_min','Suhu Udara Minimum (AWS)','°C','number',NULL,NULL,'aws','[\"JAM_PENUH\",\"AGM1B\"]',175,NULL,1,'2026-10-20 05:24:49','2026-11-26 05:50:44',8,'input','TA_Min',NULL,1),(70,8,'hellmann_pias','Penakar Hujan Hellmann (Pias)','pias','number',0.00,300.00,'keduanya','[\"HARIAN_0700\"]',390,NULL,0,'2026-10-20 05:24:49','2026-10-20 05:24:49',8,'input','rainHourly',NULL,0),(71,9,'counter_angin_7m_sebelum','Counter Sebelum (7 m)','km','number',0.00,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',62,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',2,'sebelum',NULL,NULL,1),(72,9,'counter_angin_7m_dibaca','Counter Dibaca (7 m)','km','number',0.00,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',64,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',2,'input',NULL,NULL,1),(73,9,'counter_angin_7m_rata','Counter Rata (7 m)','km/jam','number',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',66,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',2,'dihitung_nasional',NULL,NULL,1),(74,9,'arah_angin_10m','Arah Angin saat Peramatan (10 m)','°','number',0.00,360.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',68,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',2,'input','WD_meas',NULL,1),(75,10,'gunn_bellani_sebelum','Tinggi Air Sebelum','skala','number',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',152,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',4,'sebelum',NULL,NULL,1),(76,10,'gunn_bellani_baca_1','Tinggi Air Pembacaan I','skala','number',0.00,50.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',154,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',4,'input',NULL,NULL,1),(77,10,'gunn_bellani_baca_2','Tinggi Air Pembacaan II','skala','number',0.00,50.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',156,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',4,'input',NULL,NULL,1),(78,10,'gunn_bellani_selisih','Selisih Pembacaan (I - II)','skala','number',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',157,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',4,'dihitung_app',NULL,NULL,1),(79,11,'campbell_stokes_8jam','Penyinaran Matahari 8 Jam','jam','number',0.00,8.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',159,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',5,'input',NULL,NULL,1),(80,11,'campbell_stokes_12jam','Penyinaran Matahari 12 Jam','jam','number',0.00,12.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',160,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',5,'input',NULL,NULL,1),(81,12,'suhu_min_rumput','Tmin (Suhu Minimum Rumput)','°C','number',5.00,45.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',162,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',6,'input',NULL,NULL,1),(82,12,'suhu_min_rumput_reset','Treset (Suhu Minimum Rumput)','°C','number',5.00,45.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',163,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',6,'input',NULL,NULL,1),(83,13,'suhu_min_sangkar','Tmin (Suhu Minimum Sangkar 1,2 m)','°C','number',5.00,45.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',164,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',7,'input',NULL,NULL,1),(84,13,'suhu_min_sangkar_reset','Treset Min (Sangkar 1,2 m)','°C','number',5.00,45.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',165,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',7,'input',NULL,NULL,1),(85,13,'suhu_maks_sangkar','Tmax (Suhu Maximum Sangkar 1,2 m)','°C','number',5.00,45.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',166,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',7,'input',NULL,NULL,1),(86,13,'suhu_maks_sangkar_reset','Treset Max (Sangkar 1,2 m)','°C','number',5.00,45.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',167,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',7,'input',NULL,NULL,1),(87,14,'tekanan_udara_qfe','Tekanan Udara QFE','mb','number',900.00,1100.00,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',168,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',8,'input','PA_QFE',NULL,1),(88,15,'keadaan_udara_hujan','Hujan',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',180,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(89,15,'keadaan_udara_rambun','Rambun Tiba-tiba',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',181,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(90,15,'keadaan_udara_pembekuan','Pembekuan (Embun Upas)',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',182,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(91,15,'keadaan_udara_haze','Kabut Debu (Haze)',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',183,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(92,15,'keadaan_udara_embun','Embun',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',184,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(93,15,'keadaan_udara_badai_debu','Badai Debu',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',185,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(94,15,'keadaan_udara_kabut','Kabut',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',186,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(95,15,'keadaan_udara_angin_ribut','Angin Ribut Kencang',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',187,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(96,15,'keadaan_udara_buruk_tanpa_rambun','Udara Buruk Tanpa Rambun',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',188,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',9,'input',NULL,NULL,1),(97,16,'keadaan_cuaca_peramatan','Keadaan Cuaca Waktu Peramatan',NULL,'select',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',190,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',10,'input',NULL,NULL,1),(98,16,'event_cuaca','EVENT',NULL,'text',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',192,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',10,'input',NULL,NULL,1),(99,16,'catatan_agm1a','CATATAN AGM 1-A',NULL,'text',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',194,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',10,'input',NULL,NULL,1),(100,16,'catatan_gunbellani','CATATAN GUNBELLANI',NULL,'text',NULL,NULL,'keduanya','[\"JAM_PENUH\",\"AGM1B\"]',196,NULL,1,'2026-11-26 05:50:44','2026-11-26 05:50:44',10,'input',NULL,NULL,1);
/*!40000 ALTER TABLE `instrument_parameters` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `instruments`
--

DROP TABLE IF EXISTS `instruments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `instruments` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `nama` varchar(191) NOT NULL,
  `kategori` enum('aws','taman_alat','fenologi') NOT NULL DEFAULT 'taman_alat',
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `urutan_form` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `instruments`
--

LOCK TABLES `instruments` WRITE;
/*!40000 ALTER TABLE `instruments` DISABLE KEYS */;
INSERT INTO `instruments` VALUES (1,'Psikrometer Sangkar 1,2 m','taman_alat',1,1,'2026-10-20 05:24:49','2026-10-20 05:24:49'),(3,'Open Pan Evaporimeter (OP Penguapan)','taman_alat',1,3,'2026-10-20 05:24:49','2026-10-20 05:24:49'),(4,'Psikrometer Assman (Bertingkat)','taman_alat',1,11,'2026-10-20 05:24:49','2026-11-26 05:50:14'),(6,'Pengamatan Kualitatif (Tanah & Hujan)','taman_alat',1,13,'2026-10-20 05:24:49','2026-11-26 05:50:14'),(7,'Termometer Tanah (Gundul & Berumput)','taman_alat',1,14,'2026-10-20 05:24:49','2026-11-26 05:50:14'),(8,'Pengamatan Luar FDIH & Harian','taman_alat',1,8,'2026-10-20 05:24:49','2026-10-20 05:24:49'),(9,'Anemometer & Wind Vane (Angin)','taman_alat',1,2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(10,'Gunn-Bellani (Gunbellani)','taman_alat',1,4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(11,'Campbell-Stokes (Lama Penyinaran)','taman_alat',1,5,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(12,'Termometer Suhu Minimum Rumput','taman_alat',1,6,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(13,'Termometer Suhu Udara Ekstrem (Sangkar 1,2 m)','taman_alat',1,7,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(14,'Tekanan Udara QFE & Alat Luar','taman_alat',1,8,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(15,'Keadaan Udara','taman_alat',1,9,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(16,'Keadaan Cuaca Waktu Peramatan & Catatan','taman_alat',1,10,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(17,'Piche Evaporimeter (Penguapan Piche)','taman_alat',1,12,'2026-11-26 05:50:14','2026-11-26 05:50:14');
/*!40000 ALTER TABLE `instruments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(191) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) unsigned NOT NULL,
  `reserved_at` int(10) unsigned DEFAULT NULL,
  `available_at` int(10) unsigned NOT NULL,
  `created_at` int(10) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(191) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'2026_01_01_000001_create_users_table',1),(2,'2026_01_01_000002_create_schedules_table',1),(3,'2026_01_01_000003_create_observations_table',1),(4,'2026_01_01_000004_create_rekap_skp_triwulan_table',1),(5,'2026_09_29_100053_create_settings_table',1),(6,'2026_09_29_100055_create_instruments_table',1),(7,'2026_09_29_100056_create_instrument_parameters_table',1),(8,'2026_09_29_100057_create_observation_values_table',1),(9,'2026_09_29_151542_create_phenology_tables',1),(10,'2026_10_11_000001_add_gdrive_fields_to_observations_table',1),(11,'2026_10_11_000002_add_email_to_users_table',1),(12,'2026_10_11_000003_update_schema_for_national_form_and_revisions',1),(13,'2026_10_15_131418_create_jobs_table',1),(14,'2026_10_15_131419_create_failed_jobs_table',1),(15,'2026_10_15_140000_drop_is_synoptic_from_schedules_table',1),(16,'2026_10_15_140100_add_foto_sumber_to_observations_table',1),(17,'2026_10_15_150000_create_skp_exports_table',1),(18,'2026_10_17_100000_add_unlock_audit_to_rekap_skp_triwulan_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `observation_values`
--

DROP TABLE IF EXISTS `observation_values`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `observation_values` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `observation_id` bigint(20) unsigned NOT NULL,
  `parameter_id` bigint(20) unsigned NOT NULL,
  `nilai_aws` varchar(191) DEFAULT NULL,
  `nilai_manual` varchar(191) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `observation_values_observation_id_foreign` (`observation_id`),
  KEY `observation_values_parameter_id_foreign` (`parameter_id`),
  CONSTRAINT `observation_values_observation_id_foreign` FOREIGN KEY (`observation_id`) REFERENCES `observations` (`id`) ON DELETE CASCADE,
  CONSTRAINT `observation_values_parameter_id_foreign` FOREIGN KEY (`parameter_id`) REFERENCES `instrument_parameters` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=1065 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `observation_values`
--

LOCK TABLES `observation_values` WRITE;
/*!40000 ALTER TABLE `observation_values` DISABLE KEYS */;
INSERT INTO `observation_values` VALUES (1057,97,57,NULL,'8','2026-10-29 09:03:15','2026-10-29 09:03:15'),(1058,97,58,NULL,'0','2026-10-29 09:03:15','2026-10-29 09:03:15'),(1059,97,59,NULL,'0','2026-10-29 09:03:15','2026-10-29 09:03:15'),(1060,97,60,NULL,'0','2026-10-29 09:03:15','2026-10-29 09:03:15'),(1061,97,61,NULL,'0','2026-10-29 09:03:15','2026-10-29 09:03:15'),(1062,97,62,NULL,'0','2026-10-29 09:03:15','2026-10-29 09:03:15'),(1063,97,68,'0',NULL,'2026-10-29 09:03:15','2026-10-29 09:03:15'),(1064,97,69,'0',NULL,'2026-10-29 09:03:15','2026-10-29 09:03:15');
/*!40000 ALTER TABLE `observation_values` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `observations`
--

DROP TABLE IF EXISTS `observations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `observations` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `approved_by` bigint(20) unsigned DEFAULT NULL,
  `schedule_id` bigint(20) unsigned NOT NULL,
  `tanggal` date NOT NULL,
  `status_pengamatan` enum('lengkap','dibatalkan') NOT NULL DEFAULT 'lengkap',
  `alasan_batal` text DEFAULT NULL,
  `foto_path` varchar(191) DEFAULT NULL,
  `status_approval` enum('pending','approved','revision') NOT NULL DEFAULT 'pending',
  `catatan_supervisor` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `foto_gdrive_id` varchar(191) DEFAULT NULL,
  `foto_gdrive_url` text DEFAULT NULL,
  `shift` enum('pagi','siang') NOT NULL DEFAULT 'pagi',
  `photo_slot` varchar(191) DEFAULT NULL,
  `photo_ref` varchar(191) DEFAULT NULL,
  `foto_sumber` enum('kamera','galeri') DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `observations_user_id_foreign` (`user_id`),
  KEY `observations_approved_by_foreign` (`approved_by`),
  KEY `observations_schedule_id_foreign` (`schedule_id`),
  CONSTRAINT `observations_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `observations_schedule_id_foreign` FOREIGN KEY (`schedule_id`) REFERENCES `schedules` (`id`) ON DELETE CASCADE,
  CONSTRAINT `observations_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=98 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `observations`
--

LOCK TABLES `observations` WRITE;
/*!40000 ALTER TABLE `observations` DISABLE KEYS */;
INSERT INTO `observations` VALUES (97,3,NULL,12,'2026-10-29','lengkap',NULL,NULL,'pending',NULL,'2026-10-29 09:03:15','2026-10-29 09:03:15',NULL,NULL,'siang',NULL,NULL,NULL);
/*!40000 ALTER TABLE `observations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `parameter_options`
--

DROP TABLE IF EXISTS `parameter_options`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `parameter_options` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `parameter_kode` varchar(191) NOT NULL,
  `nilai` varchar(191) NOT NULL,
  `label` varchar(191) DEFAULT NULL,
  `urutan` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=58 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `parameter_options`
--

LOCK TABLES `parameter_options` WRITE;
/*!40000 ALTER TABLE `parameter_options` DISABLE KEYS */;
INSERT INTO `parameter_options` VALUES (1,'keadaan_tanah','Basah','Basah',4,'2026-10-20 05:24:49','2026-11-26 05:50:14'),(2,'keadaan_tanah','Kering','Kering',2,'2026-10-20 05:24:49','2026-10-20 05:24:49'),(3,'keadaan_tanah','Lembab','Lembab',3,'2026-10-20 05:24:49','2026-10-20 05:24:49'),(4,'keadaan_hujan','Ringan','Ringan',2,'2026-10-20 05:24:49','2026-11-26 05:50:14'),(5,'keadaan_hujan','Sedang','Sedang',3,'2026-10-20 05:24:49','2026-11-26 05:50:14'),(6,'keadaan_hujan','Lebat','Lebat',4,'2026-10-20 05:24:49','2026-11-26 05:50:14'),(7,'keadaan_hujan','Tidak Ada Hujan','Tidak Ada Hujan',4,'2026-10-20 05:24:49','2026-10-20 05:24:49'),(8,'keadaan_tanah','Pecah-pecah','Pecah-pecah',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(9,'keadaan_tanah','Berdebu','Berdebu',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(10,'keadaan_tanah','Becek','Becek',5,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(11,'keadaan_tanah','Tergenang Air','Tergenang Air',6,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(12,'keadaan_hujan','Tidak Ada','Tidak Ada',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(13,'keadaan_udara_hujan','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(14,'keadaan_udara_hujan','ringan - Kurang dari 13mm /jam','ringan - Kurang dari 13mm /jam',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(15,'keadaan_udara_hujan','sedang - 13mm /jam sampai 38mm /jam','sedang - 13mm /jam sampai 38mm /jam',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(16,'keadaan_udara_hujan','lebat - Lebih dari 38mm /jam','lebat - Lebih dari 38mm /jam',4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(17,'keadaan_udara_rambun','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(18,'keadaan_udara_rambun','ringan - Butir-butir es kecil dan jarang sering bercampur dengan hujan','ringan - Butir-butir es kecil dan jarang sering bercampur dengan hujan',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(19,'keadaan_udara_rambun','sedang - Jika meleleh dapat menghasilkan genangan air seperti pada hujan sedang','sedang - Jika meleleh dapat menghasilkan genangan air seperti pada hujan sedang',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(20,'keadaan_udara_rambun','lebat - Palawija rusak karenanya daun-daun terlepas dari pohonnya dapat memecahkan kaca','lebat - Palawija rusak karenanya daun-daun terlepas dari pohonnya dapat memecahkan kaca',4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(21,'keadaan_udara_pembekuan','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(22,'keadaan_udara_pembekuan','ringan - Sedikit memengaruhi tumbuh-tumbuhan','ringan - Sedikit memengaruhi tumbuh-tumbuhan',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(23,'keadaan_udara_pembekuan','sedang - Sebagian tumbuh-tumbuhan mati','sedang - Sebagian tumbuh-tumbuhan mati',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(24,'keadaan_udara_pembekuan','tebal - Sebagian besar tumbuh-tumbuhan mati','tebal - Sebagian besar tumbuh-tumbuhan mati',4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(25,'keadaan_udara_haze','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(26,'keadaan_udara_haze','ringan - Penglihatan kurang dari 4 km','ringan - Penglihatan kurang dari 4 km',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(27,'keadaan_udara_haze','sedang - Penglihatan kurang dari 2 km','sedang - Penglihatan kurang dari 2 km',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(28,'keadaan_udara_haze','tebal - Penglihatan kurang dari 1 km','tebal - Penglihatan kurang dari 1 km',4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(29,'keadaan_udara_embun','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(30,'keadaan_udara_embun','ringan - Tetes-tetes air kecil','ringan - Tetes-tetes air kecil',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(31,'keadaan_udara_embun','sedang - Tetes-tetes air besar','sedang - Tetes-tetes air besar',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(32,'keadaan_udara_badai_debu','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(33,'keadaan_udara_badai_debu','ringan - Penglihatan kurang dari 4 km','ringan - Penglihatan kurang dari 4 km',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(34,'keadaan_udara_badai_debu','sedang - Penglihatan kurang dari 2 km','sedang - Penglihatan kurang dari 2 km',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(35,'keadaan_udara_badai_debu','tebal - Penglihatan kurang dari 1 km','tebal - Penglihatan kurang dari 1 km',4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(36,'keadaan_udara_kabut','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(37,'keadaan_udara_kabut','ringan - Penglihatan kurang dari 2 km','ringan - Penglihatan kurang dari 2 km',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(38,'keadaan_udara_kabut','sedang - Penglihatan kurang dari 1 km','sedang - Penglihatan kurang dari 1 km',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(39,'keadaan_udara_kabut','tebal - Penglihatan kurang dari 200 m','tebal - Penglihatan kurang dari 200 m',4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(40,'keadaan_udara_angin_ribut','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(41,'keadaan_udara_angin_ribut','lemah - Kencang : kecepatan 30-50 km/jam','lemah - Kencang : kecepatan 30-50 km/jam',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(42,'keadaan_udara_angin_ribut','sedang - Amat kencang : kecepatan diatas 50 km/jam','sedang - Amat kencang : kecepatan diatas 50 km/jam',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(43,'keadaan_udara_buruk_tanpa_rambun','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(44,'keadaan_udara_buruk_tanpa_rambun','ringan - Guntur dan kilat kadang-kadang','ringan - Guntur dan kilat kadang-kadang',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(45,'keadaan_udara_buruk_tanpa_rambun','sedang - Sering terjadi guntur dan kilat dengan hujan sedang,kec. angin 30-70 km/jam','sedang - Sering terjadi guntur dan kilat dengan hujan sedang,kec. angin 30-70 km/jam',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(46,'keadaan_udara_buruk_tanpa_rambun','kuat - Guntur dan kilat terus menerus dengan hujan lebat,kec. angin di atas 70 km/jam','kuat - Guntur dan kilat terus menerus dengan hujan lebat,kec. angin di atas 70 km/jam',4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(47,'keadaan_cuaca_peramatan','-','-',1,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(48,'keadaan_cuaca_peramatan','0 - Langit tak berawan / sedikit berawan','0 - Langit tak berawan / sedikit berawan',2,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(49,'keadaan_cuaca_peramatan','1 - Perawanan berganti-ganti / berubah-ubah','1 - Perawanan berganti-ganti / berubah-ubah',3,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(50,'keadaan_cuaca_peramatan','2 - Langit berawan seluruhnya','2 - Langit berawan seluruhnya',4,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(51,'keadaan_cuaca_peramatan','3 - Badai debu','3 - Badai debu',5,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(52,'keadaan_cuaca_peramatan','4 - Kabut/kabur yang tebal','4 - Kabut/kabur yang tebal',6,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(53,'keadaan_cuaca_peramatan','5 - Hujan rintik-rintik','5 - Hujan rintik-rintik',7,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(54,'keadaan_cuaca_peramatan','6 - Hujan','6 - Hujan',8,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(55,'keadaan_cuaca_peramatan','7 - Salju','7 - Salju',9,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(56,'keadaan_cuaca_peramatan','8 - Hujan tiba-tiba','8 - Hujan tiba-tiba',10,'2026-11-26 05:50:14','2026-11-26 05:50:14'),(57,'keadaan_cuaca_peramatan','9 - Udara buruk dengan / tanpa hujan','9 - Udara buruk dengan / tanpa hujan',11,'2026-11-26 05:50:14','2026-11-26 05:50:14');
/*!40000 ALTER TABLE `parameter_options` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rekap_skp_triwulan`
--

DROP TABLE IF EXISTS `rekap_skp_triwulan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `rekap_skp_triwulan` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `tahun` int(11) NOT NULL,
  `triwulan` varchar(191) NOT NULL,
  `total_pengamatan_valid` int(11) NOT NULL DEFAULT 0,
  `file_pdf_path` varchar(191) DEFAULT NULL,
  `tanggal_generate` timestamp NOT NULL DEFAULT current_timestamp(),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `status` varchar(191) NOT NULL DEFAULT 'pending',
  `approved_by` bigint(20) unsigned DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `catatan` text DEFAULT NULL,
  `dibuka_oleh` bigint(20) unsigned DEFAULT NULL,
  `dibuka_at` timestamp NULL DEFAULT NULL,
  `alasan_buka` text DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `rekap_skp_triwulan_user_id_foreign` (`user_id`),
  KEY `rekap_skp_triwulan_approved_by_foreign` (`approved_by`),
  KEY `rekap_skp_triwulan_dibuka_oleh_foreign` (`dibuka_oleh`),
  CONSTRAINT `rekap_skp_triwulan_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `rekap_skp_triwulan_dibuka_oleh_foreign` FOREIGN KEY (`dibuka_oleh`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `rekap_skp_triwulan_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rekap_skp_triwulan`
--

LOCK TABLES `rekap_skp_triwulan` WRITE;
/*!40000 ALTER TABLE `rekap_skp_triwulan` DISABLE KEYS */;
/*!40000 ALTER TABLE `rekap_skp_triwulan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `schedules`
--

DROP TABLE IF EXISTS `schedules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `schedules` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `jam_utc` time NOT NULL,
  `jam_wib` time NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `kelompok` enum('JAM_PENUH','AGM1B') NOT NULL DEFAULT 'JAM_PENUH',
  `shift` enum('pagi','siang') NOT NULL DEFAULT 'pagi',
  `is_mandatory_photo` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `schedules`
--

LOCK TABLES `schedules` WRITE;
/*!40000 ALTER TABLE `schedules` DISABLE KEYS */;
INSERT INTO `schedules` VALUES (1,'00:00:00','07:00:00','2026-10-20 05:24:48','2026-10-20 05:24:48','JAM_PENUH','pagi',1),(2,'00:30:00','07:30:00','2026-10-20 05:24:48','2026-10-20 05:24:48','AGM1B','pagi',0),(3,'01:00:00','08:00:00','2026-10-20 05:24:48','2026-10-20 05:24:48','JAM_PENUH','pagi',0),(4,'02:00:00','09:00:00','2026-10-20 05:24:48','2026-10-20 05:24:48','JAM_PENUH','pagi',0),(5,'03:00:00','10:00:00','2026-10-20 05:24:48','2026-10-20 05:24:48','JAM_PENUH','pagi',0),(6,'04:00:00','11:00:00','2026-10-20 05:24:48','2026-10-20 05:24:48','JAM_PENUH','pagi',0),(7,'05:00:00','12:00:00','2026-10-20 05:24:48','2026-10-20 05:24:48','JAM_PENUH','pagi',0),(8,'06:00:00','13:00:00','2026-10-20 05:24:48','2026-10-20 05:24:48','JAM_PENUH','pagi',0),(9,'06:30:00','13:30:00','2026-10-20 05:24:48','2026-10-20 05:24:48','AGM1B','pagi',0),(10,'07:00:00','14:00:00','2026-10-20 05:24:48','2026-10-20 05:24:48','JAM_PENUH','pagi',0),(11,'08:00:00','15:00:00','2026-10-20 05:24:49','2026-10-20 05:24:49','JAM_PENUH','siang',0),(12,'09:00:00','16:00:00','2026-10-20 05:24:49','2026-10-20 05:24:49','JAM_PENUH','siang',0),(13,'10:00:00','17:00:00','2026-10-20 05:24:49','2026-10-20 05:24:49','JAM_PENUH','siang',1),(14,'10:30:00','17:30:00','2026-10-20 05:24:49','2026-10-20 05:24:49','AGM1B','siang',0),(15,'11:00:00','18:00:00','2026-10-20 05:24:49','2026-10-20 05:24:49','JAM_PENUH','siang',0),(16,'12:00:00','19:00:00','2026-10-20 05:24:49','2026-10-20 05:24:49','JAM_PENUH','siang',0),(17,'13:00:00','20:00:00','2026-10-20 05:24:49','2026-10-20 05:24:49','JAM_PENUH','siang',0),(18,'14:00:00','21:00:00','2026-10-20 05:24:49','2026-10-20 05:24:49','JAM_PENUH','siang',0),(19,'15:00:00','22:00:00','2026-10-20 05:24:49','2026-10-20 05:24:49','JAM_PENUH','siang',0);
/*!40000 ALTER TABLE `schedules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `settings`
--

DROP TABLE IF EXISTS `settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `settings` (
  `key` varchar(191) NOT NULL,
  `value` longtext NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `settings`
--

LOCK TABLES `settings` WRITE;
/*!40000 ALTER TABLE `settings` DISABLE KEYS */;
INSERT INTO `settings` VALUES ('jam_mulai','7','2026-10-20 05:24:49','2026-10-20 05:24:49'),('jam_selesai','22','2026-10-20 05:24:49','2026-10-20 05:24:49');
/*!40000 ALTER TABLE `settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skp_exports`
--

DROP TABLE IF EXISTS `skp_exports`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `skp_exports` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `requested_by` bigint(20) unsigned NOT NULL,
  `target_user_id` bigint(20) unsigned DEFAULT NULL,
  `tahun` int(11) NOT NULL,
  `periode` varchar(191) NOT NULL,
  `status` enum('antre','proses','selesai','gagal') NOT NULL DEFAULT 'antre',
  `file_path` varchar(191) DEFAULT NULL,
  `jumlah_pegawai` int(11) NOT NULL DEFAULT 0,
  `pesan_error` text DEFAULT NULL,
  `selesai_pada` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `skp_exports_requested_by_foreign` (`requested_by`),
  KEY `skp_exports_target_user_id_foreign` (`target_user_id`),
  CONSTRAINT `skp_exports_requested_by_foreign` FOREIGN KEY (`requested_by`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `skp_exports_target_user_id_foreign` FOREIGN KEY (`target_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skp_exports`
--

LOCK TABLES `skp_exports` WRITE;
/*!40000 ALTER TABLE `skp_exports` DISABLE KEYS */;
/*!40000 ALTER TABLE `skp_exports` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `nama` varchar(191) NOT NULL,
  `nip` varchar(191) NOT NULL,
  `email` varchar(191) DEFAULT NULL,
  `role` enum('pengamat','penyelia','admin') NOT NULL DEFAULT 'pengamat',
  `password` varchar(191) NOT NULL,
  `must_change_password` tinyint(1) NOT NULL DEFAULT 1,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_nip_unique` (`nip`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Admin','A001','admin@bmkg.go.id','admin','$2y$12$B0M2jTblNt7vwZ7snQyZleE6enjHclxcSJzuGXf/H8gMUXiKgeGB6',0,NULL,'2026-10-20 05:24:45','2026-11-24 02:59:11'),(2,'Richardus Teguh Prayitno','P001','teguh@bmkg.go.id','penyelia','$2y$12$fybZSmhmRSM8kxdGbdUFUermF5.j6yAxUe/xy5P7gsoBCf4Xv2S1e',0,NULL,'2026-10-20 05:24:45','2026-11-24 02:59:11'),(3,'Achmad Sulistyo E.P','P002','achmad@bmkg.go.id','pengamat','$2y$12$xGV/2sLOsFBJd7awlNf46egU0YpyVEbTtuXQBxxW3V2KVIFUj5Sra',0,NULL,'2026-10-20 05:24:46','2026-11-24 02:59:12'),(4,'Edy Susanto','P003','edy@bmkg.go.id','pengamat','$2y$12$gWC6tOuVUM9iNi.C7qN2XOQfi23OZ2/S/dJgeeuJSFnSzF9ZNqRbe',0,NULL,'2026-10-20 05:24:46','2026-11-24 02:59:12'),(5,'Eko Taufiq Suharmanto','P004','eko@bmkg.go.id','pengamat','$2y$12$CWITp0Dlaltn4ykFe/iZ1.A3yjgDi1DPM5VRhxBAn38RKsXerpWGC',0,NULL,'2026-10-20 05:24:47','2026-11-24 02:59:13'),(7,'Muryanti','P005','muryanti@bmkg.go.id','pengamat','$2y$12$LnRGCwkmhBFKqMm/dD2X.e9XNeDP/Hxx2ym4wJCpht009206CwS4O',0,NULL,'2026-10-20 05:24:47','2026-11-24 02:59:13'),(8,'Nursamsiah, S.Si., M.Si.','P006','nursamsiah@bmkg.go.id','pengamat','$2y$12$XcXB.50ozsmApafmrvMAKe8vAMo0sI.DAaT8T1aRL//ilQNoKXuEa',0,NULL,'2026-10-20 05:24:48','2026-11-24 02:59:14'),(9,'Shandy Al Mughozali','P007','shandy@bmkg.go.id','pengamat','$2y$12$zsZHqSqXbBXZWauPteUqNu73BDf119NEwgt1hIP6iyLFyG9lxVTna',0,NULL,'2026-10-20 05:24:48','2026-11-24 02:59:14');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-26 13:01:33
