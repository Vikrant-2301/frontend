"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { FaInstagram, FaYoutube, FaCalendarPlus } from "react-icons/fa";

export default function RegistrationPopup({ onClose }) {
  const popupRef = useRef(null);
  const [shouldShow, setShouldShow] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const showTime = new Date("2025-06-29T01:30:00Z");
    const now = new Date();
    if (now >= showTime) setShouldShow(true);
  }, []);

  useEffect(() => {
    if (!shouldShow) return;

    document.body.style.overflow = "hidden";
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        onClose();
      }
    };

    const handleScroll = () => {
      const el = popupRef.current;
      if (!el) return;
      const isAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      setAtBottom(isAtBottom);
    };

    const el = popupRef.current;
    if (el) el.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.body.style.overflow = "";
      if (el) el.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [shouldShow, onClose]);

  const onAnyInteraction = () => onClose();

  const addToCalendar = () => {
    const title = "DiscoverArch - The Social Hub Jury";
    const description = "Final Jury on YouTube. Join us live!";
    const location = "https://www.youtube.com/@discoverarch";
    const start = "20250712T083000Z";
    const end = "20250712T113000Z";
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${start}/${end}&details=${encodeURIComponent(
      description
    )}&location=${encodeURIComponent(location)}&sf=true&output=xml`;
    window.open(url, "_blank");
    onAnyInteraction();
  };

  const handleDotClick = () => {
    if (popupRef.current) {
      popupRef.current.scrollBy({ top: 100, behavior: "smooth" });
    }
  };

  if (!shouldShow) return null;

  const shortlisted = [
    {
      team: "Team 1",
      members: [
        {
          name: "Priy Ranjan Yadav",
          college: "School of Planning and Architecture, Bhopal",
          uid: "archi_QCCkp9bdc74uNa",
        },
        {
          name: "Manasi Varade",
          college: "School of Planning and Architecture, Bhopal",
          uid: "archi_QCCkp9bdc74uNa",
        },
        {
          name: "Pranali Dhawas",
          college: "School of Planning and Architecture, Bhopal",
          uid: "archi_QCCkp9bdc74uNa",
        },
      ],
    },
    {
      team: "Team 2",
      members: [
        {
          name: "Laya Mariya Jose",
          college: "SPA New Delhi",
          uid: "archi_QJPn48z2OHvhmh",
        },
      ],
    },
    {
      team: "Team 3",
      members: [
        {
          name: "Tharanya Shree",
          college: "RVS School of Architecture",
          uid: "archi_QFEd6NSuSTli98",
        },
      ],
    },
    {
      team: "Team 4",
      members: [
        {
          name: "Neel Aniruddha Nafrey",
          college: "Rachna Sansad Academy of Architecture",
          uid: "archi_QFmwDs2VnpfU0G",
        },
        {
          name: "Hussain Muffadel Zaveri",
          college: "Rachna Sansad Academy of Architecture",
          uid: "archi_QFmwDs2VnpfU0G",
        },
      ],
    },
    {
      team: "Team 5",
      members: [
        {
          name: "Naishargi Gupta",
          college: "Anant National University",
          uid: "archi_QHE7NHsIycA4Ma",
        },
      ],
    },
    {
      team: "Team 6",
      members: [
        {
          name: "Trần Quang Huy",
          college: "University of Architecture Ho Chi Minh City",
          uid: "archi_QIoUSRYebuZvyM",
        },
        {
          name: "Lê Đình Minh Thư",
          college: "University of Architecture Ho Chi Minh City",
          uid: "archi_QIoUSRYebuZvyM",
        },
      ],
    },
    {
      team: "Team 7",
      members: [
        {
          name: "Ishita Vijay",
          college: "L.S. Raheja School of Architecture",
          uid: "archi_QMnJna7CrWYbHN",
        },
        {
          name: "Rashi Sanklecha",
          college: "L.S. Raheja School of Architecture",
          uid: "archi_QMnJna7CrWYbHN",
        },
        {
          name: "Sneha Pawar",
          college: "L.S. Raheja School of Architecture",
          uid: "archi_QMnJna7CrWYbHN",
        },
        {
          name: "Gauri Patil",
          college: "L.S. Raheja School of Architecture",
          uid: "archi_QMnJna7CrWYbHN",
        },
      ],
    },
    {
      team: "Team 8",
      members: [
        {
          name: "Pihu Diwan",
          college: "School of Planning and Architecture, Bhopal",
          uid: "archi_QXneB4p6qN5W8B",
        },
      ],
    },
    {
      team: "Team 9",
      members: [
        {
          name: "Harshitha N Kumar",
          college: "SPA Vijayawada",
          uid: "archi_QYkJZIz5oJXoK8",
        },
      ],
    },
    {
      team: "Team 10",
      members: [
        {
          name: "Kushvanth Kumar",
          college: "Vivekananda Global University",
          uid: "archi_Qaeq0bdbtCxlBb",
        },
      ],
    },
    {
      team: "Team 11",
      members: [
        {
          name: "Akanksha Dulloo",
          college: "SPA New Delhi",
          uid: "archi_QbdkZkVQLdVXJs",
        },
      ],
    },
    {
      team: "Team 12",
      members: [
        {
          name: "Stuti Agarwal",
          college: "AIT-SAP",
          uid: "archi_QLQCMS98vSWsfp",
        },
      ],
    },
    {
      team: "Team 13",
      members: [
        {
          name: "Eekshitha S",
          college: "BMS College Of Architecture",
          uid: "archi_QLa2055QpM3zd9",
        },
        {
          name: "Bhavya Nama",
          college: "BMS College Of Architecture",
          uid: "archi_QLa2055QpM3zd9",
        },
        {
          name: "Eshikka Suresh Babu",
          college: "BMS College Of Architecture",
          uid: "archi_QLa2055QpM3zd9",
        },
      ],
    },
    {
      team: "Team 14",
      members: [
        {
          name: "Simran Sinha",
          college: "School of Architecture and Planning",
          uid: "archi_QJ0ToAzvpbEpx7",
        },
        {
          name: "Naveen Kumar M",
          college: "School of Architecture and Planning",
          uid: "archi_QJ0ToAzvpbEpx7",
        },
        {
          name: "Vidhu Smriti",
          college: "School of Architecture and Planning",
          uid: "archi_QJ0ToAzvpbEpx7",
        },
        {
          name: "Deepti Andrea N.",
          college: "School of Architecture and Planning",
          uid: "archi_QJ0ToAzvpbEpx7",
        },
      ],
    },
    {
      team: "Team 15",
      members: [
        {
          name: "Yash Krupashankar Kature",
          college: "SMEF'S BRICK SCHOOL OF ARCHITECTURE, PUNE",
          uid: "archi_QdyO4QBmy5S8YT",
        },
        {
          name: "Kadambari Jathar",
          college: "IDEAS, Nagpur",
          uid: "archi_QdyO4QBmy5S8YT",
        },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-8">
      <div
        ref={popupRef}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-auto rounded-2xl bg-white shadow-2xl border border-gray-200 animate-popup transition-all hide-scrollbar"
      >
        {/* Top Gradient Ribbon */}
        <div className="h-2 w-full bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-400 rounded-t-2xl animate-glow" />

        <div className="p-6 md:p-8 space-y-8 text-gray-800">
          {/* Heading */}
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Final Jury Announcement 🎓
            </h2>
            <div className="bg-blue-50 border mt-2 border-blue-200 text-blue-800 text-sm rounded-lg px-4 py-2 mb-4">
              The preliminary jury has concluded. Shortlisted teams have been
              notified via email. Join us for the final jury of{" "}
              <strong>DiscoverArch – The Social Hub</strong>:
            </div>

            {/* Event Details */}
            <ul className="mt-4 space-y-2 text-[15px]">
              <li>
                📅 <strong>Date:</strong> 12th July 2025
              </li>
              <li>
                ⏰ <strong>Time:</strong> 2:00 PM – 5:00 PM IST
              </li>
              <li>
                📍 <strong>Platform:</strong>{" "}
                <a
                  href="https://www.youtube.com/@discoverarch"
                  className="text-blue-600 underline hover:text-blue-800"
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube Live
                </a>
              </li>
            </ul>

            {/* Calendar Button */}
            <button
              onClick={addToCalendar}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium transition"
            >
              <FaCalendarPlus className="text-lg" />
              Add to Google Calendar
            </button>
          </div>

          {/* Shortlisted Participants */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Shortlisted Teams</h3>
            <div className="grid gap-5 md:grid-cols-2 pr-1">
              {shortlisted.map((team, index) => (
                <div
                  key={index}
                  className="border rounded-lg bg-white p-4 shadow-sm hover:shadow-md transition"
                >
                  <h4 className="text-indigo-600 font-semibold text-sm mb-2">
                    {team.team}{" "}
                    <span className="text-gray-500 font-normal">
                      ({team.members[0].uid})
                    </span>
                  </h4>
                  <ul className="space-y-3 text-sm">
                    {team.members.map((member, idx) => (
                      <li key={idx} className="border-l-4 border-blue-500 pl-3">
                        <p className="font-medium">{member.name}</p>
                        <p className="text-gray-600 text-xs">
                          {member.college}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Social + Contact */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-t pt-4">
            <div className="flex flex-wrap gap-3">
              <a
                href="https://instagram.com/discoverarch"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-md text-sm font-medium transition"
              >
                <FaInstagram />
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@discoverarch"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition"
              >
                <FaYoutube />
                YouTube
              </a>
            </div>

            <Link
              href="/contact"
              onClick={onAnyInteraction}
              className="text-sm text-blue-600 underline hover:text-blue-800"
            >
              Contact Us
            </Link>
          </div>

          <p className="text-xs text-center text-gray-500 mt-3">
            Or email us at{" "}
            <a
              href="mailto:contact.discoverarch@gmail.com"
              className="text-blue-600 underline"
            >
              contact.discoverarch@gmail.com
            </a>
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-4 text-2xl text-gray-400 hover:text-gray-700 transition"
        >
          &times;
        </button>

        {/* Animation styles */}
        <style jsx>{`
          @keyframes popup {
            0% {
              transform: scale(0.9);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          .animate-popup {
            animation: popup 0.25s ease-out forwards;
          }

          @keyframes glowPulse {
            0%,
            100% {
              box-shadow: 0 0 6px #6366f1, 0 0 12px #ec4899, 0 0 16px #fde047;
            }
            50% {
              box-shadow: 0 0 10px #6366f1, 0 0 16px #ec4899, 0 0 22px #fde047;
            }
          }
          .animate-glow {
            animation: glowPulse 2.5s ease-in-out infinite;
          }

          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
        {/* Scroll Down Icon */}
        {!atBottom && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce text-xl pointer-events-none">
            ↓
          </div>
        )}
      </div>
    </div>
  );
}
