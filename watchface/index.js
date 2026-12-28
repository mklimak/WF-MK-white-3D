// WF MK white 3D, 390 x 450, Amazfit Active 2 (Square).
// Obrázky sú v ../assets/390x450-active2

const digits = (prefix) => Array.from({ length: 10 }, (_, i) => `${prefix}_${i}.png`)
const frames = (prefix) => Array.from({ length: 21 }, (_, i) => `${prefix}_${i}.png`)

// stred ciferníka
const CX = 195
const CY = 225

// Údaje rozsvieteného displeja
function drawData(level) {
  const DATE = digits('date')
  const WEEK = Array.from({ length: 7 }, (_, i) => `week_${i}.png`) // 0 = pondelok

  hmUI.createWidget(hmUI.widget.IMG, { x: 0, y: 0, src: 'bg.png', show_level: level })

  // kruhy (v batériovom je aj ikonka s výplňou podľa stavu)
  hmUI.createWidget(hmUI.widget.IMG_LEVEL, {
    x: 91, y: 187, image_array: frames('step'), image_length: 21,
    type: hmUI.data_type.STEP, show_level: level
  })
  hmUI.createWidget(hmUI.widget.IMG_LEVEL, {
    x: 157, y: 272, image_array: frames('batt'), image_length: 21,
    type: hmUI.data_type.BATTERY, show_level: level
  })

  // kalendárový lístok: deň v hlavičke, pod ním dátum
  hmUI.createWidget(hmUI.widget.IMG_WEEK, {
    x: 175, y: 113, week_en: WEEK, week_sc: WEEK, week_tc: WEEK, show_level: level
  })
  hmUI.createWidget(hmUI.widget.IMG_DATE, {
    day_startX: 165, day_startY: 136, day_zero: 1,
    day_en_array: DATE, day_sc_array: DATE, day_tc_array: DATE,
    day_unit_en: 'slash.png', day_unit_sc: 'slash.png', day_unit_tc: 'slash.png',
    month_startX: 200, month_startY: 136, month_zero: 1,
    month_en_array: DATE, month_sc_array: DATE, month_tc_array: DATE,
    show_level: level
  })

  const value = (props) => hmUI.createWidget(hmUI.widget.TEXT_IMG, {
    align_h: hmUI.align.CENTER_H, h_space: 0, show_level: level, ...props
  })
  const unit = (img) => ({ unit_en: img, unit_sc: img, unit_tc: img })

  value({ x: 93, y: 207, w: 72, font_array: digits('val'), type: hmUI.data_type.STEP })
  value({ x: 159, y: 291, w: 72, font_array: digits('bat'), type: hmUI.data_type.BATTERY, ...unit('percent.png') })
  value({
    x: 225, y: 199, w: 70, font_array: digits('temp'), type: hmUI.data_type.WEATHER_CURRENT,
    negative_image: 'minus_temp.png', ...unit('deg_temp.png')
  })
  value({
    x: 232, y: 236, w: 30, font_array: digits('mini'), type: hmUI.data_type.WEATHER_LOW,
    negative_image: 'minus_mini.png', ...unit('deg_mini.png')
  })
  value({
    x: 260, y: 236, w: 30, font_array: digits('mini'), type: hmUI.data_type.WEATHER_HIGH,
    negative_image: 'minus_mini.png', ...unit('deg_mini.png')
  })
}

// Ručičky: najprv tiene (stred posunutý od svetla), nad nimi samotné ručičky.
function drawHands(level) {
  hmUI.createWidget(hmUI.widget.TIME_POINTER, {
    hour_centerX: CX + 4, hour_centerY: CY + 7, hour_posX: 14, hour_posY: 109, hour_path: 'shadow_hour.png',
    minute_centerX: CX + 6, minute_centerY: CY + 10, minute_posX: 14, minute_posY: 166, minute_path: 'shadow_minute.png',
    second_centerX: CX + 9, second_centerY: CY + 14, second_posX: 13, second_posY: 169, second_path: 'shadow_second.png',
    show_level: level
  })
  hmUI.createWidget(hmUI.widget.TIME_POINTER, {
    hour_centerX: CX, hour_centerY: CY, hour_posX: 10, hour_posY: 105, hour_path: 'hour.png',
    minute_centerX: CX, minute_centerY: CY, minute_posX: 10, minute_posY: 162, minute_path: 'minute.png',
    minute_cover_path: 'cap.png', minute_cover_x: CX - 28, minute_cover_y: CY - 28,
    second_centerX: CX, second_centerY: CY, second_posX: 9, second_posY: 165, second_path: 'second.png',
    second_cover_path: 'dot.png', second_cover_x: CX - 3, second_cover_y: CY - 3,
    show_level: level
  })
}

// Always-on: len kroky (hore) a väčšia batéria, bez tieňov
function drawAod(level) {
  hmUI.createWidget(hmUI.widget.IMG, { x: 0, y: 0, src: 'aod_bg.png', show_level: level })

  const value = (props) => hmUI.createWidget(hmUI.widget.TEXT_IMG, {
    align_h: hmUI.align.CENTER_H, h_space: 0, show_level: level, ...props
  })
  const percent = 'aod_bat_percent.png'

  value({ x: 165, y: 128, w: 60, font_array: digits('aod_val'), type: hmUI.data_type.STEP })
  value({
    x: 145, y: 288, w: 100, font_array: digits('aod_bat'), type: hmUI.data_type.BATTERY,
    unit_en: percent, unit_sc: percent, unit_tc: percent
  })

  hmUI.createWidget(hmUI.widget.TIME_POINTER, {
    hour_centerX: CX, hour_centerY: CY, hour_posX: 9, hour_posY: 105, hour_path: 'aod_hour.png',
    minute_centerX: CX, minute_centerY: CY, minute_posX: 9, minute_posY: 162, minute_path: 'aod_minute.png',
    minute_cover_path: 'aod_cap.png', minute_cover_x: CX - 15, minute_cover_y: CY - 15,
    show_level: level
  })
}

WatchFace({
  build() {
    const normal = hmUI.show_level.ONLY_NORMAL
    const aod = hmUI.show_level.ONAL_AOD // názov je v Zepp API naozaj takto

    drawData(normal)
    drawHands(normal)
    drawAod(aod)
  }
})
