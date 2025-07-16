import React, { useEffect, useState } from "react";
import Layout from "Layout";
import "./styles.scss";
import AccountDetail from "components/Account/trader_account_info";
import { Pagination } from 'antd';
import CredentialsModal, {
  NewAccountCredentials,
} from "components/Account/credentialsModal";
import { ToastContainer, toast } from 'react-toastify';
import { mixPostV1, mixPostV2 } from "services/mixin";
import { API_URL } from "env";
interface UserData {
  accountId: string;
  masterPassword: string;
  readOnlyPassword: string;
  platform: string;
}
export let userData: UserData[] = [];

const Dashboard: React.FC = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [checked, setChecked] = useState(true);
  const [isShowModalCredentials, setIsShowModalCredentials] = useState(false);
  const [newAccountModal, setNewAccountModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState("");
  const [countUpdate, setCountUpdate] = useState<number>(0)
  const [countSecond, setCountSecond] = useState<number>(11)
  const [loadings, setLoadings] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPage, setTotalPage] = useState<number>(1);
  const [userLevelAccounts, setUserLevelAccounts] = useState<
    Array<{
      idAccount: number
      accountId: string;
      index: number;
      accountBalance: number;
      status: "active" | "inactive" | "suspended";
      accountType: "admin" | "user" | "guest";
      accountLevel: "basic" | "premium" | "enterprise";
      endDate: Date;
      loginCredentials: {
        loginID: string;
        masterPassword: string;
        readOnlyPassword: string;
      };
      currency?: string;
      perfomance: {
        profit: number;
        Equity: number;
        PnL: number;
      };
      platform: string;
      user: {
        userId: string;
        userName: string;
      };
    }>
  >();
  const handleToggle = () => {
    setChecked((prev) => !prev);
  };
  const handleShowModalCredentials = (value: boolean, accountId: string) => {
    setIsShowModalCredentials(value);
    setSelectedAccount(accountId);
  };
  async function onSaveNewAccount(
    accountId: string,
    nickname: string,
    balanceSize: string,
    platform: string,
    broker: string,
  ) {
    try {
      if (!accountId || !nickname || !balanceSize || !platform || !broker) {
        toast.error('Please fill all fields', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        return;
      }
      if (isNaN(parseFloat(balanceSize)) || parseFloat(balanceSize) <= 0) {
        toast.error('Balance size must be a positive number', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        return;
      }
      if (userData.some((item) => item.accountId === accountId)) {
        const updateAccount = userLevelAccounts?.find((item) => item.accountId === accountId);
        const updateInfo = await fetch(API_URL + `/api/v1/be/trade_account/${updateAccount?.idAccount}?nickname=${nickname}&balance_size=${parseFloat(balanceSize)}&platform=${platform}&broker=${broker}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        )
        if (updateInfo.status) {
          toast.success('Updated account information', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
          const count = countUpdate + 1
          setCountUpdate(count)
        } else {
          toast.error('There is an error', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
        }
        return;
      }
      const res2 = await mixPostV2(`/terminal-accounts`, {
        login_id: accountId,
        app_type: platform,
        broker: broker,
        balance_size: parseFloat(balanceSize),
        nickname: nickname,
      })
      const res = await mixPostV1(`/api/v1/be/trade_account`, {
        account_number: accountId,
        nickname: nickname,
        balance_size: parseFloat(balanceSize),
        platform: platform,
        broker: broker,
      })
      if (!res.status || !res2.status) {
        toast.error('There is an error', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        return;
      }



      // if (!response.ok) {
      //   throw new Error("Failed to create account");
      // }
      // const data = await response.json();
      // if (data.success) {
      //   setUserLevelAccounts((prevAccounts = []) => [
      //     ...prevAccounts,
      //     {
      //       idAccount: 1,
      //       accountId: accountId,
      //       index: prevAccounts.length,
      //       accountBalance: 0,
      //       status: "active",
      //       accountType: "user",
      //       accountLevel: "basic",
      //       endDate: new Date(),
      //       loginCredentials: {
      //         loginID: accountId,
      //         masterPassword: masterPassword,
      //         readOnlyPassword: readOnlyPassword,
      //       },
      //       currency: "USD",
      //       perfomance: {
      //         profit: 0,
      //         Equity: 0,
      //         PnL: 0,
      //       },
      //       platform: platform,
      //       user: {
      //         userId: accountId,
      //         userName: "New User",
      //       },
      //     },
      //   ]);
      //   userData.push({
      //     accountId: accountId,
      //     masterPassword: masterPassword,
      //     readOnlyPassword: readOnlyPassword,
      //     platform: platform,
      //   });
      // } else {
      //   throw new Error("Failed to create account");
      // }

      if (res.status && res2.status) {
        toast.success('Created a new account', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        const count = countUpdate + 1
        setCountUpdate(count)
      }
    } catch (error) {
      console.error("Error creating new account:", error);
      toast.error('There is an error', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  }


  // Function to delete an account ( unstable )
  const deleteAccount = async (id: number) => {
    const token = localStorage.getItem('token')
    const res = await fetch(API_URL + `/api/v1/be/trade_account/${id}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "DELETE",
    })

    if (res.status) {
      toast.success('Deleted Successful', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      const count = countUpdate + 1
      setCountUpdate(count)
    } else {
      toast.error('There is an error', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  }

  const getData = async () => {
    const token = localStorage.getItem('token')
    fetch(API_URL + `/api/v1/be/trade_accounts?page=${currentPage}&sort[]=created_at,desc`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token || ''}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        // Assuming the API returns an array of accounts in data.items
        const accounts = data.data.items || [];
        setUserLevelAccounts(
          accounts.map((account: any, index: number) => ({
            idAccount: account.id,
            accountId: account.account_number,
            index: index,
            accountBalance: 0,
            status: "active",
            accountType: "user",
            accountLevel: "basic",
            endDate: new Date(account.created_at),
            loginCredentials: {
              loginID: account.account_number,
              masterPassword: account.account_password,
              readOnlyPassword: "", // No readonly password in API
            },
            currency: "USD",
            perfomance: {
              profit: 0,
              Equity: 0,
              PnL: 0,
            },
            platform: account.platform,
            user: {
              userId: account.account_number,
              userName: account.nickname || "Unknown User",
            },
          }))
        );
        userData = accounts.map((account: any) => ({
          accountId: account.account_number,
          masterPassword: account.account_password,
          readOnlyPassword: "",
          platform: account.platform,
        }));
        setTotalPage(data.data.total_pages || 1);
      })
      .catch((error) => console.error("Error fetching accounts:", error));

  }

  useEffect(() => {
    if (countSecond === 10) {
      getData()
      setLoadings(false);
    }

    if (countSecond === 0) {
      setCountSecond(10)
      return
    }

    const timer = setTimeout(() => {
      setCountSecond(prev => prev - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [countSecond, countUpdate])

  useEffect(() => {
    getData();
    setLoadings(false);
  }, [currentPage, countUpdate]);

  return (
    <Layout>
      <div className="accounts-overview _tw">
        <nav className="breadcrumb__container">
          <div
            className="breadcrumb__gradient breadcrumb__gradient--left"
            data-gradient="left"
            style={{ display: "none" }}
          ></div>
          <ul className="breadcrumb" data-breadcrumb-scroll-container="">
            <li className="breadcrumb-item">
              <a href="/accounts-overview">Trader</a>
            </li>
            <li className="breadcrumb-item active">Accounts Overview</li>
          </ul>
          <div
            className="breadcrumb__gradient breadcrumb__gradient--right"
            data-gradient="right"
            style={{ display: "none" }}
          ></div>
        </nav>

        <div className="_sectionHeaderItem_1aplf_3">
          <div className="_mainSectionContainer_1aplf_56">
            <div className="_itemTitleWrapper_1aplf_32">
              <div
                className="relative flex size-4 items-center justify-center -mr-2"
                data-sentry-component="Pulse"
                data-sentry-source-file="Pulse.tsx"
              >
                <div className="_animation_unxb2_3 bg-symbol-badge-success-opacity absolute inset-0 rounded-full"></div>
                <div className="bg-symbol-badge-success-full size-[4px] flex-shrink-0 rounded-full"></div>
              </div>
              <h6 className="_itemTitle_1aplf_17 text-headings-h6">
                Active accounts
              </h6>
              <div
                className="h-[38px] px-4 flex items-center justify-center bg-background-secondary rounded-[4px] border border-border-secondary cursor-pointer hover:bg-background-hover transition-colors duration-200 ease-in-out"
                onClick={() => setNewAccountModal(!newAccountModal)}
              >
                <p className="flex items-center gap-2 text-blue-500 m-0">
                  + Add new account
                </p>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <label
                  className="cursor-pointer select-none text-labels-small text-content-primary text-right"
                  htmlFor="custom-checkbox"
                  onClick={handleToggle} // Click vào label cũng toggle luôn
                >
                  Show only visible
                </label>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  data-state={checked ? "checked" : "unchecked"}
                  value="on"
                  id="custom-checkbox"
                  className={`_checkbox_ve4hm_3 _medium_ve4hm_39 ${checked ? "checked-class" : ""
                    }`}
                  onClick={handleToggle}
                >
                  {checked ? (
                    <span
                      className="_indicator_ve4hm_23"
                      data-sentry-element="RadixCheckbox.Indicator"
                      data-sentry-source-file="Checkbox.tsx"
                      style={{ pointerEvents: "none" }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="_icon_ve4hm_34"
                        data-sentry-element="CheckIcon"
                        data-sentry-source-file="Checkbox.tsx"
                      >
                        <path
                          d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                    </span>
                  ) : null}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* <AccountDetail
          idAccount={0}
          accountId="1510971109"
          accountType="admin"
          accountLevel="basic"
          endDate={new Date("2025-07-03T00:00:00Z")}
          index={0}
          perfomance={{
            profit: -15.89,
            Equity: 9974.95,
            PnL: -15.89,
          }}
          currency="USD"
          loginCredentials={{
            loginID: "1510971109",
            masterPassword: "master123",
            readOnlyPassword: "readonly123",
          }}
          platform="MT5"
          user={{
            userId: "1510971109",
            userName: "John Doe",
          }}
          accountBalance={0}
          status={"active"}
          setIsShowModalCredentials={(value, accountId) =>
            handleShowModalCredentials(value, accountId)
          }
          deleteAccount={deleteAccount}
        /> */}

        {/* danh sach user */}

        <div className="_sectionHeaderItem_1aplf_3">
          <div className="_mainSectionContainer_1aplf_56">
            <div className="_itemTitleWrapper_1aplf_32">
              <div
                className="relative flex size-4 items-center justify-center -mr-2"
                data-sentry-component="Pulse"
                data-sentry-source-file="Pulse.tsx"
              >
                <div className="_animation_unxb2_3 bg-symbol-badge-success-opacity absolute inset-0 rounded-full"></div>
                <div className="bg-symbol-badge-success-full size-[4px] flex-shrink-0 rounded-full"></div>
              </div>
              <h6 className="_itemTitle_1aplf_17 text-headings-h6">
                LUMIR account
              </h6>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <label
                  className="cursor-pointer select-none text-labels-small text-content-primary text-right"
                  htmlFor="custom-checkbox"
                  onClick={handleToggle} // Click vào label cũng toggle luôn
                >
                  Show all
                </label>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  data-state={checked ? "checked" : "unchecked"}
                  value="on"
                  id="custom-checkbox"
                  className={`_checkbox_ve4hm_3 _medium_ve4hm_39 ${checked ? "checked-class" : ""
                    }`}
                  onClick={handleToggle}
                >
                  {checked ? (
                    <span
                      className="_indicator_ve4hm_23"
                      data-sentry-element="RadixCheckbox.Indicator"
                      data-sentry-source-file="Checkbox.tsx"
                      style={{ pointerEvents: "none" }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="_icon_ve4hm_34"
                        data-sentry-element="CheckIcon"
                        data-sentry-source-file="Checkbox.tsx"
                      >
                        <path
                          d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                    </span>
                  ) : null}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Danh sách tài khoản con */}

        <div
          className="flex flex-col gap-4 mt-6"
          data-sentry-component="AccountList"
          data-sentry-source-file="AccountList.tsx"
        >
          {loadings == false ? (
            (userLevelAccounts ?? []).map((account, index) => (
              <AccountDetail
                key={index}
                idAccount={account.idAccount}
                accountId={account.accountId}
                accountBalance={account.accountBalance}
                index={index}
                status={account.status}
                accountType={account.accountType}
                accountLevel={account.accountLevel}
                endDate={account.endDate}
                loginCredentials={account.loginCredentials}
                perfomance={account.perfomance}
                platform={account.platform}
                currency={account.currency}
                user={account.user}
                setIsShowModalCredentials={(value, accountId) =>
                  handleShowModalCredentials(value, accountId)
                } // Pass the index to the function
                deleteAccount={deleteAccount}
              />
            ))
          ) : (
            <div className="flex items-center justify-center h-64">
              <p className="text-content-primary text-headings-h6">
                Loading accounts...
              </p>
            </div>
          )
          }
        </div>
        <Pagination
          className="mt-6"
          current={currentPage}
          total={30}
          align="center"
          pageSize={10}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
          showLessItems={true}
          showTitle={false}
          hideOnSinglePage={true}
        />

        <Footer />
        {isShowModalCredentials && (
          <CredentialsModal
            accountId={selectedAccount}
            setIsShowModalCredentials={() =>
              setIsShowModalCredentials(!isShowModalCredentials)
            }
          />
        )}
        {newAccountModal && (
          <NewAccountCredentials
            onClose={() => setNewAccountModal(!newAccountModal)}
            onSave={async (value) => {
              if (!value) return;
              await onSaveNewAccount(
                value.accountId,
                value.nickName,
                value.balanceSize.toString(),
                value.platform,
                value.broker
              );
              setNewAccountModal(false);
            }}
          />
        )}
      </div>
    </Layout>
  );
};
export default Dashboard;

const Footer = () => {
  return (
    <>
      <div className="mt-6">
        <div
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
          data-sentry-component="PotentialAccount"
          data-sentry-source-file="PotentialAccount.tsx"
        >
          <div
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-[4px] bg-background-secondary px-3 py-6 text-center"
            data-sentry-component="PotentialAccountBox"
            data-sentry-source-file="PotentialAccountBox.tsx"
          >
            <div className="pointer-events-none absolute left-[0px] top-0">
              <div
                className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-active left-[-10px] top-[-100px]"
                data-sentry-component="Gradient"
                data-sentry-source-file="Gradient.tsx"
              ></div>
              <div className="relative bottom-[140px] right-[250px]">
                <svg
                  width="441"
                  height="322"
                  viewBox="0 0 441 322"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  data-sentry-element="OrnamentsBoldIcon"
                  data-sentry-source-file="PotentialAccountBox.tsx"
                >
                  <g opacity="0.35">
                    <path
                      d="M301.514 235.324L301.773 235.048L301.514 234.772L258.301 188.857V149.136L339.157 235.048L258.301 320.986V281.265L301.514 235.324ZM166.383 235.074L247.239 149.136V188.857L185.062 254.922L166.383 235.074ZM221.564 293.68L247.239 266.375V320.959L221.564 293.68ZM193.729 264.102L247.241 207.244V247.935L212.877 284.448L193.729 264.102Z"
                      stroke="#E9B460"
                      stroke-width="0.805"
                    ></path>
                  </g>
                  <g opacity="0.07">
                    <path
                      d="M135.684 198.293L135.943 198.017L135.684 197.741L92.471 151.826V112.105L173.327 198.017L92.471 283.955V244.233L135.684 198.293ZM0.55269 198.043L81.409 112.105V151.826L19.2324 217.891L0.55269 198.043ZM55.7343 256.649L81.4086 229.344V283.928L55.7343 256.649ZM27.8988 227.071L81.4107 170.213V210.904L47.047 247.416L27.8988 227.071Z"
                      stroke="#E9B460"
                      stroke-width="0.805"
                    ></path>
                  </g>
                  <g opacity="0.08">
                    <path
                      d="M402.139 129.062L402.398 128.786L402.139 128.51L358.926 82.5957V42.8743L439.782 128.786L358.926 214.724V175.003L402.139 129.062ZM267.008 128.812L347.864 42.8746V82.5957L285.687 148.66L267.008 128.812ZM322.189 187.418L347.864 160.113V214.698L322.189 187.418ZM294.354 157.84L347.866 100.983V141.674L313.502 178.186L294.354 157.84Z"
                      stroke="#E9B460"
                      stroke-width="0.805"
                    ></path>
                  </g>
                  <g opacity="0.1">
                    <path
                      d="M239.529 87.2027L239.788 86.9268L239.528 86.651L196.316 40.7364V1.01496L277.172 86.9269L196.316 172.865V133.144L239.529 87.2027ZM104.397 86.953L185.254 1.01518V40.7364L123.077 106.801L104.397 86.953ZM159.579 145.559L185.253 118.254V172.838L159.579 145.559ZM131.744 115.981L185.255 59.1234V99.8141L150.892 136.326L131.744 115.981Z"
                      stroke="#E9B460"
                      stroke-width="0.805"
                    ></path>
                  </g>
                </svg>
              </div>
            </div>
            <div>
              <div className="mb-2 grid justify-center">
                <span className="flex w-fit justify-center rounded-[5px] border-solid border-border-secondary p-3 text-content-active">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18.4909 6.6135L19.4725 5.27607L17.497 3.81595L16.4541 5.22699C15.4479 4.71166 14.3314 4.35583 13.1534 4.20859V2.45399H16.2209V0H7.63197V2.45399H10.6995V4.20859C5.79147 4.82209 1.98779 8.99387 1.98779 14.0614C1.98779 19.546 6.44178 24 11.9264 24C17.4111 24 21.8651 19.546 21.8651 14.0614C21.8774 11.092 20.5645 8.42945 18.4909 6.6135ZM11.9387 21.546C7.81601 21.546 4.45405 18.184 4.45405 14.0614C4.45405 9.93865 7.81601 6.57669 11.9387 6.57669C16.0614 6.57669 19.4234 9.93865 19.4234 14.0614C19.4234 18.1963 16.0614 21.546 11.9387 21.546Z"
                      fill="currentColor"
                    ></path>
                    <path
                      d="M12.8588 8.40491H11.0183V14.0736C11.0183 14.5767 11.4355 14.9939 11.9386 14.9939H17.6073V13.1534H12.8588V8.40491Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </span>
              </div>
              <h3 className="m-0 mb-2 text-headings-h3 text-content-primary">
                Free Trial
              </h3>
              <div className="mb-3 text-headings-headline text-functional-active">
                Master your skills
              </div>
              <div className="mx-5 mb-3 text-body-small text-content-tertiary">
                Practice your trading without risking anything, and be ready for
                the real challenge when it comes!
              </div>
            </div>
            <ul className="mb-0 list-none p-6">
              <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                <div
                  aria-hidden="true"
                  className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                  data-sentry-component="FunctionalIcon"
                  data-sentry-source-file="FunctionalIcon.tsx"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                No eligibility for LUMIR Account
              </li>
              <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                <div
                  aria-hidden="true"
                  className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                  data-sentry-component="FunctionalIcon"
                  data-sentry-source-file="FunctionalIcon.tsx"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                14 days
              </li>
              <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                <div
                  aria-hidden="true"
                  className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                  data-sentry-component="FunctionalIcon"
                  data-sentry-source-file="FunctionalIcon.tsx"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                Basic Account Analysis
              </li>
              <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                <div
                  aria-hidden="true"
                  className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                  data-sentry-component="FunctionalIcon"
                  data-sentry-source-file="FunctionalIcon.tsx"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                Limited Apps
              </li>
            </ul>
            <a
              href="/free-trial"
              className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 relative z-0 mt-3 _fullWidth_rcmwj_278"
            >
              Start Free Trial
            </a>
          </div>
          <div
            className="relative flex h-full flex-col justify-between overflow-hidden rounded-[4px] bg-background-secondary px-3 py-6 text-center"
            data-sentry-component="PotentialAccountBox"
            data-sentry-source-file="PotentialAccountBox.tsx"
          >
            <div className="pointer-events-none absolute left-[0px] top-0">
              <div
                className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-active left-[-10px] top-[-100px]"
                data-sentry-component="Gradient"
                data-sentry-source-file="Gradient.tsx"
              ></div>
              <div className="relative bottom-[140px] right-[250px]">
                <svg
                  width="441"
                  height="322"
                  viewBox="0 0 441 322"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  data-sentry-element="OrnamentsBoldIcon"
                  data-sentry-source-file="PotentialAccountBox.tsx"
                >
                  <g opacity="0.35">
                    <path
                      d="M301.514 235.324L301.773 235.048L301.514 234.772L258.301 188.857V149.136L339.157 235.048L258.301 320.986V281.265L301.514 235.324ZM166.383 235.074L247.239 149.136V188.857L185.062 254.922L166.383 235.074ZM221.564 293.68L247.239 266.375V320.959L221.564 293.68ZM193.729 264.102L247.241 207.244V247.935L212.877 284.448L193.729 264.102Z"
                      stroke="#E9B460"
                      stroke-width="0.805"
                    ></path>
                  </g>
                  <g opacity="0.07">
                    <path
                      d="M135.684 198.293L135.943 198.017L135.684 197.741L92.471 151.826V112.105L173.327 198.017L92.471 283.955V244.233L135.684 198.293ZM0.55269 198.043L81.409 112.105V151.826L19.2324 217.891L0.55269 198.043ZM55.7343 256.649L81.4086 229.344V283.928L55.7343 256.649ZM27.8988 227.071L81.4107 170.213V210.904L47.047 247.416L27.8988 227.071Z"
                      stroke="#E9B460"
                      stroke-width="0.805"
                    ></path>
                  </g>
                  <g opacity="0.08">
                    <path
                      d="M402.139 129.062L402.398 128.786L402.139 128.51L358.926 82.5957V42.8743L439.782 128.786L358.926 214.724V175.003L402.139 129.062ZM267.008 128.812L347.864 42.8746V82.5957L285.687 148.66L267.008 128.812ZM322.189 187.418L347.864 160.113V214.698L322.189 187.418ZM294.354 157.84L347.866 100.983V141.674L313.502 178.186L294.354 157.84Z"
                      stroke="#E9B460"
                      stroke-width="0.805"
                    ></path>
                  </g>
                  <g opacity="0.1">
                    <path
                      d="M239.529 87.2027L239.788 86.9268L239.528 86.651L196.316 40.7364V1.01496L277.172 86.9269L196.316 172.865V133.144L239.529 87.2027ZM104.397 86.953L185.254 1.01518V40.7364L123.077 106.801L104.397 86.953ZM159.579 145.559L185.253 118.254V172.838L159.579 145.559ZM131.744 115.981L185.255 59.1234V99.8141L150.892 136.326L131.744 115.981Z"
                      stroke="#E9B460"
                      stroke-width="0.805"
                    ></path>
                  </g>
                </svg>
              </div>
            </div>
            <div>
              <div className="mb-2 grid justify-center">
                <span className="flex w-fit justify-center rounded-[5px] border-solid border-border-secondary p-3 text-content-active">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clip-path="url(#clip0_22_213)">
                      <path
                        d="M17.2818 6.71587C17.8188 6.71587 18.2581 6.2765 18.2581 5.7395V2.97637C18.2581 2.43937 17.8188 2 17.2818 2H0.97637C0.439367 2 0 2.43937 0 2.97637V14.3901C0 14.9271 0.439367 15.3665 0.97637 15.3665H17.2818C17.8188 15.3665 18.2581 14.9271 18.2581 14.3901C18.2581 13.8531 17.8188 13.4138 17.2818 13.4138H1.95274V3.95274H16.3054V5.7395C16.3054 6.28627 16.7448 6.71587 17.2818 6.71587Z"
                        fill="currentColor"
                      ></path>
                      <path
                        d="M6.68847 7.27241L3.31024 10.6604L4.34519 11.6954L6.68847 9.34232L8.53381 11.1877L13.0056 6.71588L11.9706 5.68093L8.53381 9.11775L6.68847 7.27241Z"
                        fill="currentColor"
                      ></path>
                      <path
                        d="M17.2826 13.4138C13.5821 13.4138 10.5651 16.4307 10.5651 20.1312C10.5651 20.6682 11.0045 21.1076 11.5415 21.1076C12.0785 21.1076 12.5179 20.6682 12.5179 20.1312C12.5179 17.5048 14.6561 15.3665 17.2826 15.3665C19.909 15.3665 22.0473 17.5048 22.0473 20.1312C22.0473 20.6682 22.4866 21.1076 23.0236 21.1076C23.5606 21.1076 24 20.6682 24 20.1312V20.0628C24 20.0531 24 20.0336 24 20.0238C23.9414 16.3722 20.9537 13.4138 17.2826 13.4138Z"
                        fill="currentColor"
                      ></path>
                      <path
                        d="M21.6061 9.08848C21.6061 6.70614 19.6631 4.76316 17.2808 4.76316C14.8984 4.76316 12.9555 6.70614 12.9555 9.08848C12.9555 11.4708 14.8984 13.4138 17.2808 13.4138C19.6631 13.4138 21.6061 11.4806 21.6061 9.08848ZM17.2808 11.4611C15.9725 11.4611 14.9082 10.3968 14.9082 9.08848C14.9082 7.78014 15.9725 6.7159 17.2808 6.7159C18.5891 6.7159 19.6534 7.78014 19.6534 9.08848C19.6534 10.3968 18.5891 11.4611 17.2808 11.4611Z"
                        fill="currentColor"
                      ></path>
                    </g>
                    <defs>
                      <clipPath id="clip0_22_213">
                        <rect width="24" height="24" fill="currentColor"></rect>
                      </clipPath>
                    </defs>
                  </svg>
                </span>
              </div>
              <h3 className="m-0 mb-2 text-headings-h3 text-content-primary">
                LUMIR Challenge
              </h3>
              <div className="mb-3 text-headings-headline text-functional-active">
                Trade up to $200,000 LUMIR Account
              </div>
              <div className="mx-5 mb-3 text-body-small text-content-tertiary">
                Show us your trading skills. Pass the Evaluation Course and
                receive the LUMIR Account!
              </div>
            </div>
            <ul className="mb-0 list-none p-6">
              <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                <div
                  aria-hidden="true"
                  className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                  data-sentry-component="FunctionalIcon"
                  data-sentry-source-file="FunctionalIcon.tsx"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                We provide you with up to $200,000 LUMIR Account
              </li>
              <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                <div
                  aria-hidden="true"
                  className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                  data-sentry-component="FunctionalIcon"
                  data-sentry-source-file="FunctionalIcon.tsx"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                Prove your trading skills
              </li>
              <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                <div
                  aria-hidden="true"
                  className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                  data-sentry-component="FunctionalIcon"
                  data-sentry-source-file="FunctionalIcon.tsx"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                Full Account Analysis
              </li>
              <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                <div
                  aria-hidden="true"
                  className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                  data-sentry-component="FunctionalIcon"
                  data-sentry-source-file="FunctionalIcon.tsx"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                Premium Apps
              </li>
            </ul>
            <a
              href="/start-challenge"
              className="_button_rcmwj_3 _size-large_rcmwj_242 _type-primary_rcmwj_31 _kind-filled_rcmwj_31 relative z-0 mt-3 _fullWidth_rcmwj_278"
            >
              Start LUMIR Challenge
            </a>
          </div>
        </div>
      </div>

      <div className="footer mb-5 mb-md-auto">
        <div className="row my-4 small">
          <div className="col-12 small text-center text-md-end mb-md-1 mb-2 fw-bold">
            <a href="#" id="ftmo-cookie-settings" className="">
              {" "}
              Cookie settings{" "}
            </a>
            &nbsp;
            <a
              href="#"
              data-bs-toggle="modal"
              data-bs-target="#modal_privacy_policy"
            >
              {" "}
              Privacy policy{" "}
            </a>
            &nbsp;
            <a href="#" id="footer__link-terms-conditions">
              {" "}
              Terms &amp; Conditions{" "}
            </a>
          </div>

          <div className="col-12 small">
            <p>
              All information provided on this site is intended solely for
              educational purposes related to trading on financial markets and
              does not serve in any way as a specific investment recommendation,
              business recommendation, investment opportunity analysis or
              similar general recommendation regarding the trading of investment
              instruments. LUMIR only provides services of simulated trading and
              educational tools for traders. The information on this site is not
              directed at residents in any country or jurisdiction where such
              distribution or use would be contrary to local laws or
              regulations. LUMIR companies do not act as a broker and do not
              accept any deposits. The offered technical solution for the LUMIR
              platforms and data feed is powered by liquidity providers.
            </p>
          </div>
          {/* <div className="col-12 small text-left">
            2025 © Copyright - LUMIR.com Made with{" "}
            <span className="text-danger">❤</span> for trading.
          </div>
          <div className="col-12">
            <small>Version: 375a29ca </small>
          </div> */}
        </div>
      </div>

      <ToastContainer />
    </>
  );
};
