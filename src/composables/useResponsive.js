import { ref, computed, onMounted, onUnmounted } from 'vue';


//   Composable для утилит адаптивного дизайна
//   Предоставляет определение точек перелома и управление адаптивным состоянием

export function useResponsive() {
  const windowWidth = ref(window.innerWidth);
  const windowHeight = ref(window.innerHeight);
  
  // Breakpoints
  const breakpoints = {
    xs: 0,
    sm: 576,
    md: 768,
    lg: 992,
    xl: 1200,
    xxl: 1400
  };
  
  // Вычисляемые свойства
  const isMobile = computed(() => windowWidth.value < breakpoints.md);
  const isTablet = computed(() => windowWidth.value >= breakpoints.md && windowWidth.value < breakpoints.lg);
  const isDesktop = computed(() => windowWidth.value >= breakpoints.lg);
  const isLargeScreen = computed(() => windowWidth.value >= breakpoints.xl);
  
  // Current breakpoint
  const currentBreakpoint = computed(() => {
    const width = windowWidth.value;
    if (width >= breakpoints.xxl) return 'xxl';
    if (width >= breakpoints.xl) return 'xl';
    if (width >= breakpoints.lg) return 'lg';
    if (width >= breakpoints.md) return 'md';
    if (width >= breakpoints.sm) return 'sm';
    return 'xs';
  });
  
  // Проверяет, соответствует ли текущая ширина точке перелома
  const isBreakpoint = (bp) => {
    return currentBreakpoint.value === bp;
  };
  
  // Проверяет, больше ли текущая ширина указанной точки перелома
  const isBreakpointUp = (bp) => {
    return windowWidth.value >= breakpoints[bp];
  };
  
  // Проверяет, меньше ли текущая ширина указанной точки перелома
  const isBreakpointDown = (bp) => {
    return windowWidth.value < breakpoints[bp];
  };
  
  // Обновляем размеры окна
  const updateDimensions = () => {
    windowWidth.value = window.innerWidth;
    windowHeight.value = window.innerHeight;
  };
  
  // Lifecycle
  onMounted(() => {
    window.addEventListener('resize', updateDimensions);
  });
  
  onUnmounted(() => {
    window.removeEventListener('resize', updateDimensions);
  });
  
  return {
    // State
    windowWidth,
    windowHeight,
    currentBreakpoint,
    
    // Computed
    isMobile,
    isTablet,
    isDesktop,
    isLargeScreen,
    
    // Methods
    isBreakpoint,
    isBreakpointUp,
    isBreakpointDown,
    
    // Constants
    breakpoints
  };
}