import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PageId } from '../types';
import { Menu, X, ChevronDown, Award, Compass, Shield, Landmark, Briefcase, Heart, MessageSquare } from 'lucide-react';

interface NavbarProps {
  currentPage?: PageId;
  onNavigate?: (page: PageId, anchor?: string) => void;
  onSelectArticle?: (articleId: 'charity' | 'traceability' | 'reviews') => void;
}

export default function Navbar({ onNavigate, onSelectArticle }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isNewsDropdownOpen, setIsNewsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [mobileNewsOpen, setMobileNewsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const subMenuItems = [
    { name: '品牌简介', path: '/about/intro', anchor: 'intro', icon: Award },
    { name: '全球原料', path: '/about/material', anchor: 'ingredients', icon: Compass },
    { name: '资质认证', path: '/about/factory', anchor: 'traceability', icon: Shield },
    { name: '品牌博物馆', path: '/about/museum', anchor: 'museum', icon: Landmark },
    { name: '职业发展', path: '/about/career', anchor: 'career', icon: Briefcase },
  ];

  const newsSubMenuItems: { name: string; path: string; id: 'charity' | 'traceability' | 'reviews'; icon: React.ComponentType<any> }[] = [
    { name: '社会公益', path: '/brand/welfare', id: 'charity', icon: Heart },
    { name: '溯源活动', path: '/brand/trace', id: 'traceability', icon: Compass },
    { name: '口碑见证', path: '/brand/reviews', id: 'reviews', icon: MessageSquare },
  ];

  const mainNavItems = [
    { label: '首页', path: '/', page: 'home' },
    { label: '产品中心', path: '/products', page: 'products' },
    { label: '品牌动态', path: '/brand/trace', page: 'news-detail', hasDropdown: 'news' },
    { label: '关于云岚', path: '/about/intro', page: 'home', hasDropdown: 'about' },
  ];

  const handleNavClick = (path: string, pageId?: PageId, anchor?: string) => {
    navigate(path);
    if (onNavigate && pageId) {
      onNavigate(pageId, anchor);
    }
  };

  return (
    <nav
      id="top-navbar"
      className={`fixed top-0 left-0 w-full z-[60] transition-all duration-500 font-serif ${
        isHovered || isMobileMenuOpen
          ? 'bg-[#3c8639] shadow-xl border-b border-[#FFD700]/10'
          : 'bg-[#3c8639]/85 backdrop-blur-md border-b border-[#FFD700]/5'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsAboutDropdownOpen(false);
        setIsNewsDropdownOpen(false);
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[48px] md:h-[84px]">

          {/* Logo Section */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => {
              handleNavClick('/', 'home');
              setIsMobileMenuOpen(false);
            }}
          >
            <img
              src="./images/logo.svg"
              alt="云岚本草"
              className="h-8 sm:h-12 md:h-[58px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-12">
            {mainNavItems.map((item) => {
              const isSelected =
                item.path === '/'
                  ? location.pathname === '/'
                  : item.hasDropdown === 'about'
                  ? location.pathname.startsWith('/about') || location.pathname.startsWith('/traceability')
                  : item.hasDropdown === 'news'
                  ? location.pathname.startsWith('/brand')
                  : location.pathname.startsWith(item.path);

              if (item.hasDropdown === 'about') {
                return (
                  <div
                    key={item.label}
                    className="relative py-4"
                    onMouseEnter={() => setIsAboutDropdownOpen(true)}
                    onMouseLeave={() => setIsAboutDropdownOpen(false)}
                  >
                    <div
                      className={`flex items-center space-x-1 text-base md:text-[18px] font-medium transition-colors duration-300 focus:outline-none cursor-default select-none ${
                        isSelected ? 'text-[#FFD700]' : 'text-white hover:text-[#FFD700]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isAboutDropdownOpen ? 'rotate-180 text-[#FFD700]' : isSelected ? 'text-[#FFD700]' : 'text-white'}`} />
                    </div>

                    <div
                      className={`absolute right-0 mt-2 w-56 bg-[#3c8639] border border-[#FFD700]/20 rounded-md shadow-2xl overflow-hidden transition-all duration-300 transform origin-top-right ${
                        isAboutDropdownOpen
                          ? 'opacity-100 scale-100 pointer-events-auto'
                          : 'opacity-0 scale-95 pointer-events-none'
                      }`}
                    >
                      <div className="py-2">
                        {subMenuItems.map((subItem) => {
                          const Icon = subItem.icon;
                          return (
                            <button
                              key={subItem.name}
                              onClick={() => {
                                handleNavClick(subItem.path);
                                setIsAboutDropdownOpen(false);
                              }}
                              className="w-full flex items-center px-4 py-3 text-sm text-white/90 hover:text-[#FFD700] hover:bg-[#082E18] transition-all duration-300 text-left border-b border-white/5 last:border-0 cursor-pointer"
                            >
                              <Icon className="w-4 h-4 mr-3 text-[#FFD700]/80" />
                              <span className="font-sans">{subItem.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              if (item.hasDropdown === 'news') {
                return (
                  <div
                    key={item.label}
                    className="relative py-4"
                    onMouseEnter={() => setIsNewsDropdownOpen(true)}
                    onMouseLeave={() => setIsNewsDropdownOpen(false)}
                  >
                    <div
                      className={`flex items-center space-x-1 text-base md:text-[18px] font-medium transition-colors duration-300 focus:outline-none cursor-default select-none ${
                        isSelected ? 'text-[#FFD700]' : 'text-white hover:text-[#FFD700]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isNewsDropdownOpen ? 'rotate-180 text-[#FFD700]' : isSelected ? 'text-[#FFD700]' : 'text-white'}`} />
                    </div>

                    <div
                      className={`absolute right-0 mt-2 w-56 bg-[#3c8639] border border-[#FFD700]/20 rounded-md shadow-2xl overflow-hidden transition-all duration-300 transform origin-top-right ${
                        isNewsDropdownOpen
                          ? 'opacity-100 scale-100 pointer-events-auto'
                          : 'opacity-0 scale-95 pointer-events-none'
                      }`}
                    >
                      <div className="py-2">
                        {newsSubMenuItems.map((subItem) => {
                          const Icon = subItem.icon;
                          return (
                            <button
                              key={subItem.name}
                              onClick={() => {
                                handleNavClick(subItem.path);
                                if (onSelectArticle) {
                                  onSelectArticle(subItem.id);
                                }
                                setIsNewsDropdownOpen(false);
                              }}
                              className="w-full flex items-center px-4 py-3 text-sm text-white/90 hover:text-[#FFD700] hover:bg-[#082E18] transition-all duration-300 text-left border-b border-white/5 last:border-0 cursor-pointer"
                            >
                              <Icon className="w-4 h-4 mr-3 text-[#FFD700]/80" />
                              <span className="font-sans">{subItem.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.path, item.page as PageId)}
                  className={`text-base md:text-[18px] font-medium transition-colors duration-300 cursor-pointer relative py-2 ${
                    isSelected ? 'text-[#FFD700]' : 'text-white hover:text-[#FFD700]'
                  }`}
                >
                  {item.label}
                  {isSelected && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FFD700] rounded" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile menu button (44x44 touch target) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-11 h-11 flex items-center justify-center rounded-md text-white hover:text-[#FFD700] hover:bg-[#0a351c] focus:outline-none cursor-pointer"
              aria-label="切换导航菜单"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Responsive Menu Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[48px] bottom-0 z-[59] transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-2'
        } bg-[#3c8639] border-t border-[#FFD700]/20 shadow-2xl overflow-y-auto overscroll-contain`}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div className="px-4 pt-3 pb-24 space-y-1 font-serif text-white">
          <button
            onClick={() => {
              handleNavClick('/', 'home');
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-3 rounded-lg text-[16px] font-medium hover:text-[#FFD700] hover:bg-[#2d662b] transition-colors border-b border-white/10"
          >
            首页
          </button>

          <button
            onClick={() => {
              handleNavClick('/products', 'products');
              setIsMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-3 rounded-lg text-[16px] font-medium hover:text-[#FFD700] hover:bg-[#2d662b] transition-colors border-b border-white/10"
          >
            产品中心
          </button>

          <div className="border-b border-white/10">
            <button
              onClick={() => setMobileNewsOpen(!mobileNewsOpen)}
              className="flex items-center justify-between w-full text-left px-3 py-3 rounded-lg text-[16px] font-medium hover:text-[#FFD700] hover:bg-[#2d662b] transition-colors"
            >
              <span>品牌动态</span>
              <ChevronDown className={`w-5 h-5 text-[#FFD700] transition-transform duration-300 ${mobileNewsOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileNewsOpen && (
              <div className="pl-6 pr-2 py-1 space-y-1 bg-[#2d662b]/60 rounded-b-lg my-1 border-l-2 border-[#FFD700]">
                {newsSubMenuItems.map((subItem) => (
                  <button
                    key={subItem.name}
                    onClick={() => {
                      handleNavClick(subItem.path);
                      if (onSelectArticle) {
                        onSelectArticle(subItem.id);
                      }
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-[14px] font-sans text-white/90 hover:text-[#FFD700] transition-colors"
                  >
                    {subItem.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              className="flex items-center justify-between w-full text-left px-3 py-3 rounded-lg text-[16px] font-medium hover:text-[#FFD700] hover:bg-[#2d662b] transition-colors"
            >
              <span>关于云岚</span>
              <ChevronDown className={`w-5 h-5 text-[#FFD700] transition-transform duration-300 ${mobileAboutOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileAboutOpen && (
              <div className="pl-6 pr-2 py-1 space-y-1 bg-[#2d662b]/60 rounded-b-lg my-1 border-l-2 border-[#FFD700]">
                {subMenuItems.map((subItem) => (
                  <button
                    key={subItem.name}
                    onClick={() => {
                      handleNavClick(subItem.path);
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-[14px] font-sans text-white/90 hover:text-[#FFD700] transition-colors"
                  >
                    {subItem.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
