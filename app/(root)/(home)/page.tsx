'use client';

import MeetingTypeList from '@/components/MeetingTypeList';
import { useGetCalls } from '@/hooks/useGetCalls';

const Home = () => {
  const { upcomingCalls } = useGetCalls();

  const now = new Date();

  const currentTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const currentDate = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'full',
  }).format(now);

  // Get next meeting
  const nextMeeting = upcomingCalls
    ?.filter((call) => call.state?.startsAt)
    ?.sort(
      (a: any, b: any) =>
        new Date(a?.state.startsAt).getTime() -
        new Date(b?.state.startsAt).getTime()
    )[0];

  const meetingTime = nextMeeting?.state?.startsAt
    ? new Date(nextMeeting.state.startsAt).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <section className="flex size-full flex-col gap-5 text-white">
      <div className="h-[303px] w-full rounded-[20px] bg-hero bg-cover">
        <div className="flex h-full flex-col justify-between max-md:px-5 max-md:py-8 lg:p-11">
          
          {/* Upcoming Meeting */}
          <h2 className="glassmorphism max-w-[273px] rounded py-2 text-center text-base font-normal">
            {meetingTime
              ? `Upcoming Meeting at: ${meetingTime}`
              : 'No Upcoming Meetings'}
          </h2>

          {/* Current Time + Date */}
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-extrabold lg:text-7xl">
              {currentTime}
            </h1>
            <p className="text-lg font-medium text-sky-1 lg:text-2xl">
              {currentDate}
            </p>
          </div>
        </div>
      </div>

      <MeetingTypeList />
    </section>
  );
};

export default Home;