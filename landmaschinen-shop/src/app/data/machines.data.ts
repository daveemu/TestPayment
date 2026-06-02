import { Machine } from '../models/machine.model';

export const MACHINES: Machine[] = [
  {
    id: 'tractor-5000',
    name: 'AXION 960',
    model: 'CLAAS AXION 960 CMATIC',
    category: 'Traktor',
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
    description: 'Hochleistungstraktor mit 460 PS für anspruchsvollste Feldarbeiten. CEMOS automatisches Motormanagement inklusive.',
    options: [
      {
        id: 'tractor-5000-gps',
        name: 'GPS PILOT Precision',
        description: 'Vollautomatische Lenkhilfe mit RTK-Genauigkeit bis 2 cm. Inklusive 1 Jahr RTK-Korrektursignal.',
        price: 189900,
        icon: '🛰️'
      },
      {
        id: 'tractor-5000-telematic',
        name: 'TELEMATICS Pro',
        description: 'Echtzeit-Maschinendaten, Flottenmanagement & Ferndiagnose über CLAAS CONNECT Plattform. 3 Jahre Laufzeit.',
        price: 79900,
        icon: '📡'
      },
      {
        id: 'tractor-5000-cemos',
        name: 'CEMOS Auto Farming',
        description: 'KI-gestützte automatische Optimierung aller Maschinenparameter basierend auf Erntebedingungen.',
        price: 149900,
        icon: '🤖'
      }
    ]
  },
  {
    id: 'combine-x200',
    name: 'LEXION 8900',
    model: 'CLAAS LEXION 8900 Terra Trac',
    category: 'Mähdrescher',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
    description: 'Weltrekord-Mähdrescher mit 790 PS und 18m Schneidwerk-Kapazität. CEMOS Dialog Unterstützung inklusive.',
    options: [
      {
        id: 'combine-x200-harvest',
        name: 'HARVEST QUALITY Sensor',
        description: 'NIR-Sensor-Paket für Echtzeit-Feuchte, Protein- und Ölgehaltsmessung direkt am Erntestrom.',
        price: 249900,
        icon: '🌾'
      },
      {
        id: 'combine-x200-yield',
        name: 'FIELD VIEW Mapping',
        description: 'Hochauflösendes Ertragskartierungssystem mit automatischer Datenübertragung zur Farm-Management-Software.',
        price: 129900,
        icon: '🗺️'
      },
      {
        id: 'combine-x200-remote',
        name: 'REMOTE SERVICE Plus',
        description: 'Prioritäts-Ferndiagnose & OTA-Updates rund um die Uhr. Garantierte Reaktionszeit unter 2 Stunden.',
        price: 89900,
        icon: '🔧'
      }
    ]
  },
  {
    id: 'sprayer-sm500',
    name: 'AXMAT 6500',
    model: 'Pöttinger AXMAT 6500 Profi',
    category: 'Feldspritze',
    imageUrl: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80',
    description: 'Selbstfahrende Feldspritze mit 6.500 Liter Tank und 36m Gestänge für präzisen Pflanzenschutz.',
    options: [
      {
        id: 'sprayer-sm500-spot',
        name: 'SPOT SPRAY Intelligence',
        description: 'KI-basierte Einzeldüsensteuerung mit Kamera-gestützter Unkrauterkennung. Einsparung bis 70% Pflanzenschutzmittel.',
        price: 299900,
        icon: '💧'
      },
      {
        id: 'sprayer-sm500-maps',
        name: 'APPLICATION MAPS Pro',
        description: 'Teilflächenspezifische Ausbringung auf Basis von NDVI-Karten, Bodenkarten und Wetterdaten.',
        price: 119900,
        icon: '📊'
      },
      {
        id: 'sprayer-sm500-docu',
        name: 'SPRAY DOC Digital',
        description: 'Automatische digitale Spritzprotokolle nach EU-Norm, GPS-genaue Aufzeichnung aller Applikationsdaten.',
        price: 69900,
        icon: '📋'
      }
    ]
  },
  {
    id: 'harvester-fh300',
    name: 'JAGUAR 990',
    model: 'CLAAS JAGUAR 990 PowerTrac',
    category: 'Feldhäcksler',
    imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80',
    description: 'Flaggschiff-Feldhäcksler mit 816 PS. DYNAMIC POWER und TERRA TRAC-Fahrwerk für optimale Bodenschonung.',
    options: [
      {
        id: 'harvester-fh300-bio',
        name: 'BIOGAS Expert System',
        description: 'Optimierung der Häcksellänge und Kornzerkleinerung für maximale Biogasausbeute. Echtzeit-Qualitätsanalyse.',
        price: 199900,
        icon: '⚡'
      },
      {
        id: 'harvester-fh300-transfer',
        name: 'AUTO TRANSFER Assist',
        description: 'Automatisches Überlademanagement mit KI-gestützter Befülloptimierung und Fahrzeugkommunikation.',
        price: 159900,
        icon: '🚛'
      },
      {
        id: 'harvester-fh300-connect',
        name: 'FLEET CONNECT Plus',
        description: 'Vernetzung aller Erntemaschinen für koordinierten Ernteeinsatz. Dispatch-Optimierung & Logistikplanung.',
        price: 109900,
        icon: '🔗'
      }
    ]
  },
  {
    id: 'plow-p400',
    name: 'SERVO 65 M',
    model: 'Pöttinger SERVO 65 M Plus',
    category: 'Pflug',
    imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80',
    description: 'Vollhydraulischer Wendepflug mit 5-facher Einstellung für alle Bodentypen. Semi-Mounted Ausführung.',
    options: [
      {
        id: 'plow-p400-depth',
        name: 'DEPTH CONTROL Auto',
        description: 'Automatische Tiefenregelung per Bodenscan und GPS-Hangneigungserkennung für gleichmäßige Pflugtiefe.',
        price: 89900,
        icon: '📏'
      },
      {
        id: 'plow-p400-soil',
        name: 'SOIL CARE Monitor',
        description: 'Echtzeiterfassung von Zugkraft und Bodenbearbeitungsqualität mit automatischer Parameteranpassung.',
        price: 74900,
        icon: '🌱'
      },
      {
        id: 'plow-p400-doc',
        name: 'FIELD WORK Logger',
        description: 'Digitales Arbeitstagebuch mit GPS-Flächenerfassung, automatischer isoXML-Dokumentation für alle Behörden.',
        price: 49900,
        icon: '📝'
      }
    ]
  }
];
