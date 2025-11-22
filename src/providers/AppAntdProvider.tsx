import { ConfigProvider } from 'antd';
import faIR from 'antd/locale/fa_IR';
import '../theme/global.scss';
import theme from '../theme';
import type { FC, PropsWithChildren } from 'react';

type Props = PropsWithChildren;

const AppAntdProvider: FC<Props> = ({ children }) => {
  return (
    <ConfigProvider direction='rtl' theme={theme} locale={faIR}>
      {children}
    </ConfigProvider>
  );
};

export default AppAntdProvider;
