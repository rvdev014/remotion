import { colors } from '../brand';

/** Имя бренда как на лендинге: «Nazorat» обычным, «PRO» жирным и красным. */
export const Brand = () => (
  <span>
    Nazorat <b style={{ fontWeight: 800, color: colors.redDark }}>PRO</b>
  </span>
);
